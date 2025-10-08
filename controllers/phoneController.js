const pool = require('../config/database.js');

exports.getAll = async (req, res, next) => {
  try {
    const { rows } = await pool.query(
      `SELECT p.*, b.name as brand_name, m.name as model_name
       FROM phones p
       JOIN brands b ON p.brand_id=b.id
       JOIN models m ON p.model_id=m.id
       ORDER BY p.id`
    );
    console.log(rows);
    
    res.json(rows);
  } catch (err) {
    next(err);
  }
};

exports.getOne = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { rows } = await pool.query('SELECT * FROM phones WHERE id=$1', [id]);
    if (!rows.length) return res.status(404).json({ message: 'Phone not found' });
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
};

exports.getByModel = async (req, res, next) => {
  try {
    const { model_id } = req.params;
    const { rows } = await pool.query('SELECT * FROM phones WHERE model_id=$1', [model_id]);
    res.json(rows);
  } catch (err) {
    next(err);
  }
};

exports.create = async (req, res, next) => {
  try {
    const { name, price, brand_id, model_id } = req.body;
    const { rows } = await pool.query(
      'INSERT INTO phones(name, price, brand_id, model_id) VALUES($1,$2,$3,$4) RETURNING *',
      [name, price, brand_id, model_id]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    next(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, price, brand_id, model_id } = req.body;
    const { rows } = await pool.query(
      'UPDATE phones SET name=$1, price=$2, brand_id=$3, model_id=$4 WHERE id=$5 RETURNING *',
      [name, price, brand_id, model_id, id]
    );
    if (!rows.length) return res.status(404).json({ message: 'Phone not found' });
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
};

exports.remove = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { rowCount } = await pool.query('DELETE FROM phones WHERE id=$1', [id]);
    if (!rowCount) return res.status(404).json({ message: 'Phone not found' });
    res.json({ message: 'Phone deleted' });
  } catch (err) {
    next(err);
  }
};
