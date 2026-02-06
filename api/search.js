import micro from "micro-method-router";

export default micro({
  get(req, res) {
    const { q, offset, limit } = req.query;
    res.status(200).json({
      message: "Endpoint Search",
      q,
      offset,
      limit,
    });
  },
});
