import method from "micro-method-router";

export default method({
  get(req, res) {
    res.status(200).json({ message: "Endpoint Me (GET)" });
  },
  patch(req, res) {
    res.status(200).json({ message: "Endpoint Me (PATCH)" });
  },
});
