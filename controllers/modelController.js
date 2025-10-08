const pool = require('../config/database.js');

exports.getAll = async (req, res, next) => {
  try {
    const { rows } = await pool.query(
      'SELECT m.*, b.name as brand_name FROM models m JOIN brands b ON m.brand_id=b.id ORDER BY m.id'
    );
    res.json(rows);
  } catch (err) {
    next(err);
  }
};

exports.getOne = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { rows } = await pool.query('SELECT * FROM models WHERE id=$1', [id]);
    if (!rows.length) return res.status(404).json({ message: 'Model not found' });
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
};

exports.getByBrand = async (req, res, next) => {
  try {
    const { brand_id } = req.params;
    const { rows } = await pool.query('SELECT * FROM models WHERE brand_id=$1', [brand_id]);
    res.json(rows);
  } catch (err) {
    next(err);
  }
};

exports.create = async (req, res, next) => {
  try {
    const { brand_id, name } = req.body;
    const { rows } = await pool.query(
      'INSERT INTO models(brand_id, name) VALUES($1,$2) RETURNING *',
      [brand_id, name]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    next(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { brand_id, name } = req.body;
    const { rows } = await pool.query(
      'UPDATE models SET brand_id=$1, name=$2 WHERE id=$3 RETURNING *',
      [brand_id, name, id]
    );
    if (!rows.length) return res.status(404).json({ message: 'Model not found' });
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
};

exports.remove = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { rowCount } = await pool.query('DELETE FROM models WHERE id=$1', [id]);
    if (!rowCount) return res.status(404).json({ message: 'Model not found' });
    res.json({ message: 'Model deleted' });
  } catch (err) {
    next(err);
  }
};
