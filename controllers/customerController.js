const pool = require('../config/database.js');

exports.getAll = async (req, res, next) => {
  try {
    const { rows } = await pool.query('SELECT * FROM customers ORDER BY id');
    res.json(rows);
  } catch (err) {
    next(err);
  }
};

exports.getOne = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { rows } = await pool.query('SELECT * FROM customers WHERE id=$1', [id]);
    if (!rows.length) return res.status(404).json({ message: 'Customer not found' });
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
};

exports.create = async (req, res, next) => {
  try {
    const { name, phone_number } = req.body;
    const { rows } = await pool.query(
      'INSERT INTO customers(name, phone_number) VALUES($1,$2) RETURNING *',
      [name, phone_number]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    next(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, phone_number } = req.body;
    const { rows } = await pool.query(
      'UPDATE customers SET name=$1, phone_number=$2 WHERE id=$3 RETURNING *',
      [name, phone_number, id]
    );
    if (!rows.length) return res.status(404).json({ message: 'Customer not found' });
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
};

exports.remove = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { rowCount } = await pool.query('DELETE FROM customers WHERE id=$1', [id]);
    if (!rowCount) return res.status(404).json({ message: 'Customer not found' });
    res.json({ message: 'Customer deleted' });
  } catch (err) {
    next(err);
  }
};
