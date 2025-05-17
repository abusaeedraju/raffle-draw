const express = require("express");

const fs = require("fs/promises");
const path = require("path");

const dblocation = path.resolve("data.json");
exports.readFile = async () => {
  const data = await fs.readFile(dblocation);
  return JSON.parse(data);
};

exports.writeFile = async (data) => {
  await fs.writeFile(dblocation, JSON.stringify(data));
};
