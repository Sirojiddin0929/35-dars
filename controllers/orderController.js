const pool = require('../config/database.js');

exports.getAll = async (req, res, next) => {
  try {
    const { rows } = await pool.query('SELECT * FROM orders ORDER BY id');
    res.json(rows);
  } catch (err) {
    next(err);
  }
};

exports.getOne = async (req, res, next) => {
  try {
    const { id } = req.params;
    const order = await pool.query('SELECT * FROM orders WHERE id=$1', [id]);
    if (!order.rows.length) return res.status(404).json({ message: 'Order not found' });

    const items = await pool.query(
      `SELECT oi.*, p.name as phone_name, p.price as phone_price
       FROM order_items oi
       JOIN phones p ON oi.phone_id=p.id
       WHERE order_id=$1`,
      [id]
    );

    res.json({ ...order.rows[0], order_items: items.rows });
  } catch (err) {
    next(err);
  }
};

exports.getByCustomer = async (req, res, next) => {
  try {
    const { customer_id } = req.params;
    const { rows } = await pool.query('SELECT * FROM orders WHERE customer_id=$1', [customer_id]);
    res.json(rows);
  } catch (err) {
    next(err);
  }
};

exports.create = async (req, res, next) => {
  const client = await pool.connect();
  try {
    const { customer_id, order_items } = req.body;
    await client.query('BEGIN');

    const order = await client.query(
      'INSERT INTO orders(customer_id) VALUES($1) RETURNING *',
      [customer_id]
    );

    for (let item of order_items) {
      await client.query(
        'INSERT INTO order_items(order_id, phone_id, quantity) VALUES($1,$2,$3)',
        [order.rows[0].id, item.phone_id, item.quantity]
      );
    }

    
    await client.query('COMMIT');
    res.status(201).json({ message: 'Order created', order: order.rows[0] });
  } catch (err) {
    await client.query('ROLLBACK');
    next(err);
  } finally {
    client.release();
  }
};

exports.update = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { order_date, order_status } = req.body;
    const { rows } = await pool.query(
      'UPDATE orders SET order_date=$1, order_status=$2 WHERE id=$3 RETURNING *',
      [order_date, order_status, id]
    );
    if (!rows.length) return res.status(404).json({ message: 'Order not found' });
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
};

exports.updateStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { order_status } = req.body;
    const { rows } = await pool.query(
      'UPDATE orders SET order_status=$1 WHERE id=$2 RETURNING *',
      [order_status, id]
    );
    if (!rows.length) return res.status(404).json({ message: 'Order not found' });
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
};

exports.remove = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { rowCount } = await pool.query('DELETE FROM orders WHERE id=$1', [id]);
    if (!rowCount) return res.status(404).json({ message: 'Order not found' });
    res.json({ message: 'Order deleted' });
  } catch (err) {
    next(err);
  }
};
