const ticketCollection = require("./tickets");

exports.createTicket = (req, res) => {
  const { username, price } = req.body;

  const ticket = ticketCollection.create(username, price);
  console.log(ticket);
  res.status(201).json({ meg: "ticket created successfully", ticket });
};
exports.getTicket = (_req, res) => {
  const ticket = ticketCollection.find();
  res.status(200).json(ticket);
};
exports.getTicketById = (req, res) => {
  const id = req.params.id;
  console.log(id);
  const ticket = ticketCollection.findById(id);
  res.status(200).json(ticket);
};
exports.getTicketByUser = (req, res) => {
  const username = req.params.username;
  const tickets = ticketCollection.findByUsername(username);
  res.status(200).json(tickets);
};
exports.updateTicketById = (req, res) => {
  const id = req.params.id;

  const updatedTicket = ticketCollection.updateById(id, req.body);
  res.status(200).json(updatedTicket);
};
exports.updateTicketByUser = (req, res) => {
  const username = req.params.username;
  const updatedBulk = ticketCollection.updateBulk(username, req.body);
  if (updatedBulk) {
    res.status(200).json("updated successfully");
  } else {
    return res.status(404).json("can not update");
  }
};
exports.deleteTicketById = (req, res) => {
  const id = req.params.id;
  const isDeleted = ticketCollection.deleteById(id);
  if (!isDeleted) {
    return res.status(400).json("delete operation fail");
  }
  res.status(200).json("deleted successfully");
};
exports.deleteTicketByUser = (req, res) => {
  const username = req.params.username;
  const isDeleted = ticketCollection.deleteBulk(username);
  console.log(isDeleted)
  if (!isDeleted) {
    return res.status(400).json("delete operation fail");
  } else {
    res.status(200).json("delete successfully");
  }
};
exports.createBulk = (req, res) => {
  const { username, price, quantity } = req.body;
  
  const bulk = ticketCollection.createBulk(username, price, quantity);
  res.status(201).json({ msg: "Bulk created successfully", bulk });
};
exports.draw = (req, res) => {
  const wc = req.query.wc ?? 3;
  const winners = ticketCollection.draw(wc);
  if (!winners) {
    res.status(400).json("something went wrong");
  }
  res.status(200).json(winners);
};
