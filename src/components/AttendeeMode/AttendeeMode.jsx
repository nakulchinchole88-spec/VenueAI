import React from 'react';
import Chatbot from './Chatbot';
import { motion } from 'framer-motion';

const AttendeeMode = () => {
  return (
    <div className="w-full h-full flex items-center justify-center pt-8 pb-12">
      <motion.div 
        className="w-full max-w-5xl flex flex-col h-[85vh] min-h-[500px]"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Chatbot />
      </motion.div>
    </div>
  );
};

export default AttendeeMode;
