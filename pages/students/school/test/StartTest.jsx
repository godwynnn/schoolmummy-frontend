import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import CompetitionQuestions from "../../cbt/components/CompetitionQuestions";

export default function StartTest() {
  const { id,sid } = useParams();
  const navigate = useNavigate();
  
  return (
    <CompetitionQuestions id={id} clid={sid}/>
  );
}
