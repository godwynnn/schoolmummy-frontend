import React, { useState, useEffect } from "react";
import {
  PlusCircle,
  Edit,
  Trash2,
  Save,
  X,
  Loader2,
  Brain,
  Telescope
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  fetchQuestions,
  createQuestion,
  updateQuestion,
  deleteQuestion,
  syncQuestions,
  createAIQuestion,
} from "../../../src/services/questionService";
import { submitRequest } from "../../../utils/submitRequest";
import { useParams } from "react-router-dom";



export default function PreviewTest() {

    useEffect(()=>{

    },[])

    
  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <h1 className="text-xl sm:text-2xl font-semibold text-gray-800 text-center sm:text-left">
          CBT Dashboard —{"Preview"}
          {/* <span className="text-teal-600">
            {test.title || "Untitled Test"}
          </span> */}
        </h1>

        
        
      </div>
    </div>
  )
}
