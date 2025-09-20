app.get('/check', (req, res) => {
  const { number } = req.query;
  const query = `SELECT count(*) as count FROM flag WHERE ${number}`;

  db.get(query, (err, row) => {
    if (err) {
      return res.json({ success: false });
    }
    
    const hasRecords = row && row.count > 0;
    res.json({ success: hasRecords ? true : false });
  });
});