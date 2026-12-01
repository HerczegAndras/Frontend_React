import StudentList from "./Components/StudentList"
import Header from "./Components/Header"
import Footer from "./Components/footer"
import Termek from "./Components/Termekkartya"
import "./App.css"

export default function App(){
  return(
    <main>
    
      < Student
      name="Pista" 
      className="Infó"
      profession="Fekvenyomás"
      />
      

     <Termek
     nev="Telefon"
     ar={7000}
     leiras="Jó"
     korhatar={10}
     garancia="3év"/>
     <Termek
     nev="laptop"
     ar={70400}
     leiras="Jó"
     korhatar={10}
     garancia="3év"/>
     <Termek
     nev="Óra"
     ar={4000}
     leiras="Jó"
     korhatar={90}
     garancia="3év"/>
    </main>
  )
}
function Student({
  name,className,profession
}) {
return(
  <>
  <h2>{name}</h2>
  <h3>{className}</h3>
  <p>{profession}</p>
  </>
)
}













