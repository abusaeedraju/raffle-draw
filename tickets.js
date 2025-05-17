const Ticket = require("./Ticket");
const tickets = Symbol("tickets");
const { readFile, writeFile } = require("./utils");

class TicketCollection {
  constructor() {
    (async function () {
      this[tickets] = await readFile();
    }).call(this);
  }
  /**
   *
   * @param {string} username
   * @param {number} price
   * @returns
   */
  create(username, price) {
    const ticket = new Ticket(username, price);
    this[tickets].push(ticket);
    writeFile(this[tickets]);
    return ticket;
  }
  /**
   *
   * @param {string} username
   * @param {number} price
   * @param {number} quantity
   * @returns
   */
  createBulk(username, price, quantity) {
    const ticketList = [];
    for (let i = 0; i < quantity; i++) {
      ticketList.push(this.create(username, price));
    }
    writeFile(this[tickets]);
    return ticketList;
  }

  find() {
    return this[tickets];
  }

  findById(id) {
    const ticket = this[tickets].find((ticket) => ticket.id == id);
    return ticket;
  }

  findByUsername(username) {
    const ticket = this[tickets].filter(
      (ticket) => ticket.username == username
    );
    return ticket;
  }

  updateById(id, ticketBody) {
    const ticket = this.findById(id);
    ticket.username = ticketBody.username ?? ticket.username;
    ticket.price = ticketBody.price ?? ticket.price;
    writeFile(this[tickets]);
    return ticket;
  }
  /**
   *
   * @param {string} username
   * @param {string} ticketBody
   * @returns
   */
  updateBulk(username, ticketBody) {
    const userTicket = this.findByUsername(username);

    const updatedBulk = userTicket.map((ticket) =>
      this.updateById(ticket.id, ticketBody)
    );
    writeFile(this[tickets]);
    return updatedBulk;
  }

  deleteById(id) {
    const index = this[tickets].findIndex((ticket) => ticket.id == id);
    if (index == -1) {
      return false;
    } else {
      this[tickets].splice(index, 1);
      writeFile(this[tickets]);
      return true;
    }
  }
  /**
   *
   * @param {string} username
   * @returns {boolean}
   */
  deleteBulk(username) {
    const ticketList = this.findByUsername(username);
    const deletedResult = ticketList.map((ticket) =>
      this.deleteById(ticket.id)
    );
    writeFile(this[tickets]);
    return deletedResult;
  }
  /**
   *
   * @param {number} winnerCount
   * @returns
   */
  draw(winnerCount) {
    const winnerList = [];
    let flag = 0;
    while (flag < winnerCount) {
      let winner = Math.floor(Math.random() * this[tickets].length);
      if (winnerList.includes(winner)) {
        continue;
      }
      winnerList.push(winner);
      flag++;
    }
    const winnerTicket = winnerList.map((item) => this[tickets][item]);
    return winnerTicket;
  }
}

const ticketCollection = new TicketCollection();
module.exports = ticketCollection;
