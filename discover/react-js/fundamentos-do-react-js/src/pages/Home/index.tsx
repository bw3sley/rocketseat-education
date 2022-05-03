import { useState, useEffect } from "react";

import { Card, CardProps } from "../../components/Card";

import "./styles.css";

type ProfileResponse = {
  name: string;
  avatar_url: string;
} 

type User = {
  name: string;
  avatar: string;
}

export function Home() {
  const [studentName, setStudentName] = useState("Wesley Bernardes");
  const [students, setStudents] = useState<CardProps[]>([]);
  const [user, setUser] = useState<User>({} as User)

  function handleAddStudent() {
    const newStudent = {
      name: studentName,
      time: new Date().toLocaleTimeString("pt-br", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
      })
    }

    setStudents(prevState => [...prevState, newStudent]);
  }

  useEffect(() => {
    async function fetchData() {
      const response = await fetch("https://api.github.com/users/bw3sley")
      const data = await response.json() as ProfileResponse;
      
      setUser({
        name: data.name,
        avatar: data.avatar_url
      })
    }

    fetchData();
  }, [])

  return (
    <div className="container">
      <header>
        <h1>Lista de presença</h1>

        <div>
          <strong>{user.name}</strong>
          <img src={user.avatar} alt="Foto de perfil" />
        </div>
      </header>
      
      <input 
        type="text" 
        name="presence" 
        id="presence" 
        placeholder="Digite o nome..."
        onChange={(event) => setStudentName(event.target.value)}
      />
      
      <button type="button" onClick={handleAddStudent}>
          Adicionar
      </button>

      {
        students.map((student, index) => <Card key={index} name={student.name} time={student.time} /> )
      }
    </div>
  )
}