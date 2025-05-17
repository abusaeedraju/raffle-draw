const router = require("express").Router();
const {
  getTicket,
  createBulk,
  getTicketById,
  updateTicketById,
  deleteTicketById,
  getTicketByUser,
  updateTicketByUser,
  deleteTicketByUser,
  draw,
  createTicket,
} = require("./controller");

router
  .route("/ticket/:id")
  .get(getTicketById)//done
  .put(updateTicketById)//done
  .delete(deleteTicketById);//done
router
  .route("/ticket/user/:username")
  .get(getTicketByUser)//done
  .put(updateTicketByUser)//done
  .delete(deleteTicketByUser);
router.post("/bulk", createBulk);
router.get("/draw", draw);
router.route("/").get(getTicket).post(createTicket);//done

module.exports = router;
