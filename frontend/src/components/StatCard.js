import React from "react";
import { motion } from "framer-motion";

function StatCard({ title, value }) {
  return (
    <motion.div
      className="glass-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      style={{ textAlign: "center" }}
    >
      <h4 style={{ opacity: 0.7 }}>{title}</h4>
      <h2>{value}</h2>
    </motion.div>
  );
}

export default StatCard;