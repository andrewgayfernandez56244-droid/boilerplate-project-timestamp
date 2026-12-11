app.get("/api/:date?", function (req, res) {
  let dateParam = req.params.date;
  let date;

  if (!dateParam) {
    // Empty date parameter -> current time
    date = new Date();
  } else if (/^\d+$/.test(dateParam)) {
    // Purely digits -> Unix timestamp in milliseconds (must be parsed as Number)
    date = new Date(Number(dateParam));
  } else {
    // Date string (e.g., "2015-12-25")
    date = new Date(dateParam);
  }

  if (date.toString() === "Invalid Date") {
    return res.json({ error: "Invalid Date" });
  }

  res.json({
    unix: date.getTime(),
    utc: date.toUTCString()
  });
});
