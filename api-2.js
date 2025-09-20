app.get('/check', (req, res) => {
  const { number } = req.query;
  const query = `SELECT count(*) as count FROM flag WHERE ${number}`;

  db.get(query, (err, row) => {
    if (err) {
      return res.json({ result: 'I don\'t know' });
    }

    res.json({ result: 'I don\'t know' });
  });
});