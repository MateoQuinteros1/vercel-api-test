import method from "micro-method-router";

export default method({
  post(req, res) {
    res.status(200).json({ message: "Endpoint Auth Token" });
  },
});
