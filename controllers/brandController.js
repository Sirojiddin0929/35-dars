const pool = require('../config/database.js');

exports.getAll = async (req, res, next) => {
  try {
    const { rows } = await pool.query('SELECT * FROM brands ORDER BY id');
    res.json(rows);
  } catch (err) {
    next(err);
  }
};

exports.getOne = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { rows } = await pool.query('SELECT * FROM brands WHERE id=$1', [id]);
    if (!rows.length) return res.status(404).json({ message: 'Brand not found' });
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
};

exports.create = async (req, res, next) => {
  try {
    const { name } = req.body;
    const { rows } = await pool.query(
      'INSERT INTO brands(name) VALUES($1) RETURNING *',
      [name]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    next(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name } = req.body;
    const { rows } = await pool.query(
      'UPDATE brands SET name=$1 WHERE id=$2 RETURNING *',
      [name, id]
    );
    if (!rows.length) return res.status(404).json({ message: 'Brand not found' });
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
};

exports.remove = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { rowCount } = await pool.query('DELETE FROM brands WHERE id=$1', [id]);
    if (!rowCount) return res.status(404).json({ message: 'Brand not found' });
    res.json({ message: 'Brand deleted' });
  } catch (err) {
    next(err);
  }
};
