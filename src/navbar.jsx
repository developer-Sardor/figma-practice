import searchIcon from "./assets/search-icon.png"
import {BgInside, GridPictures, MainContainer, NavbarContainer, NavbarImg, NavbarLeft, NavbarLeftH1, NavbarRight, NavbarRightH5, OurServices, Person, PersonInside, Planning, Planningh5, PlanningP } from "./styles/navbar-style"
import Img from "./assets/Group 4.svg"
import Interior from "./assets/Group 6.svg"
import Exterior from "./assets/Group 5.svg"
import PlannerImg from "./assets/planner.jpg"
import Project1 from "./assets/project1.png"
import Project2 from "./assets/project2.png"
import Project3 from "./assets/project3.png"
import Project4 from "./assets/project4.png"
import Project5 from "./assets/project5.png"
import Project6 from "./assets/project6.png"
import AbramPicture from "./assets/james.svg"
import JamesPicture from "./assets/abram.svg"

const NavbarComp = () => {
  return (
<>
<MainContainer>
    <NavbarContainer>
        <NavbarLeft>
            <NavbarLeftH1>ArchiWeb</NavbarLeftH1>
        </NavbarLeft>

        <NavbarRight>
            <NavbarRightH5>Home</NavbarRightH5>
            <NavbarRightH5>Projects</NavbarRightH5>
            <NavbarRightH5>About</NavbarRightH5>
            <NavbarRightH5>Contact</NavbarRightH5>
            <NavbarImg src={searchIcon} alt="" />
        </NavbarRight>
    </NavbarContainer>

   



</MainContainer>
    <div className="background-img">
        <BgInside>
            <h1>Best Solution For Your Home</h1>
            <p>Lorem ipsum dolor sit amet, 
            consectetur adipiscing elit ut 
            aliquam, purus sit amet </p>
        </BgInside>
    </div>
<MainContainer>
    <div>
        <h2 className="ok"
        >Our Services</h2>
        <OurServices>
            <Planning>
            <img src={Img} alt="img" />
            <Planningh5>Planning</Planningh5>
            <PlanningP>Our Services Line one
                Servive line two</PlanningP>
            </Planning>
            <Planning>
            <img src={Interior} alt="img" />
            <Planningh5>Interior</Planningh5>
            <PlanningP>Our Services Line one
                Servive line two</PlanningP>
            </Planning>
            <Planning>
            <img src={Exterior} alt="img" />
            <Planningh5>Exterior</Planningh5>
            <PlanningP>Our Services Line one
                Servive line two</PlanningP>
            </Planning>
        </OurServices>
        
    </div>

    <div style={{
        display:"flex",
        marginBottom:"50px"
    }}>
        <div style={{
            flex:"3"
        }}>
            <img style={{
               width:"735px",
               height:"571px" 
            }} src={PlannerImg} alt="img" />
        </div>


        <div style={{
            flex:"2",
            display:"flex",
            flexDirection:"column",
            justifyContent:"center"
        }}>
            <h2 style={{
                color:"#2F2E2E",
                fontFamily:"Playfair Display",
                fontSize:"51px",
                fontStyle:"normal",
                fontWeight:"900",
                lineHeight:"normal",
                marginBottom:"20px"
            }}>About Us</h2>
            <p style={{
                color:"2F2E2E",
                fontFamily:"Playfair Diplay",
                fontSize:"31px",
                fontStyle:"normal",
                fontWeight:"400",
                lineHeight:"normal",
                marginBottom:"20px"
            }}>Lorem ipsum dolor sit amet, 
consectetur adipiscing elit ut 
aliquam, purus sit amet luctus 
venenatis, lectus magna fringilla 
urna, porttitor</p>
        <h5 style={{
            color:"2F2E2E",
                fontFamily:"Inter",
                fontSize:"24px",
                fontStyle:"normal",
                fontWeight:"600",
                lineHeight:"normal"
        }}>Read more</h5>
        </div>
    </div>

    <div style={{
        display:"flex",
        marginBottom:"50px"
    }}>
        <div style={{
            flex:"1"
        }}>
            <h1 style={{
                color: "#2F2E2E",
fontFamily: "Playfair Display",
fontSize: "51px",
fontStyle: "normal",
fontWeight: 900,
lineHeight: "normal"
            }}>Our Projects</h1>
        </div>

        <div style={{
            flex:"2",
            display:"flex",
            justifyContent:"space-evenly",
            alignItems:"center"
        }}>
            <h5 style={{
                                color: "#2F2E2E",
fontFamily: "Playfair Display",
fontSize: "20px",
fontStyle: "normal",
fontWeight: 600,
lineHeight: "normal"
            }}>All</h5>
            <h5 style={{
                                color: "#2F2E2E",
fontFamily: "Playfair Display",
fontSize: "20px",
fontStyle: "normal",
fontWeight: 400,
lineHeight: "normal"
            }}>Furniture</h5>
            <h5 style={{
                                color: "#2F2E2E",
fontFamily: "Playfair Display",
fontSize: "20px",
fontStyle: "normal",
fontWeight: 400,
lineHeight: "normal"
            }}>Design</h5>
            <h5 style={{
                                color: "#2F2E2E",
fontFamily: "Playfair Display",
fontSize: "20px",
fontStyle: "normal",
fontWeight: 400,
lineHeight: "normal"
            }}>House</h5>
        </div>
    </div>

    <GridPictures>
        <div className="project-p">
            <img src={Project1} alt="img"/>
            <p>Our Services Line one
                Servive line two
            </p>
        </div>

        <div className="project-p">
            <img src={Project2} alt="img"/>
            <p>Our Services Line one
                Servive line two
            </p>
        </div>

        <div className="project-p">
            <img src={Project3} alt="img"/>
            <p>Our Services Line one
                Servive line two
            </p>
        </div>

        <div className="project-p">
            <img src={Project4} alt="img"/>
            <p>Our Services Line one
                Servive line two
            </p>
        </div>

        <div className="project-p">
            <img src={Project5} alt="img"/>
            <p>Our Services Line one
                Servive line two
            </p>
        </div>

        <div className="project-p">
            <img src={Project6} alt="img"/>
            <p>Our Services Line one
                Servive line two
            </p>
        </div>
    </GridPictures>

    <h1 className="testimonial">Testimonial</h1>

    <Person>
        <PersonInside>
            <div>
            <img src={JamesPicture} alt="img" />
            </div>
            <div className="hello">
                <h2>James Passaquindici Arcand</h2>
                <p>Lorem ipsum dolor sit amet,<br />
                consectetur adipiscing elit ut <br />
                aliquam, purus sit amet luctus venenatis</p>
            </div>

        </PersonInside>




        <PersonInside>
            <div>
                <img src={AbramPicture} alt="img" />
            </div>
            <div className="hello">
                <h2>Abram Schleifer</h2>
                <p>Lorem ipsum dolor sit amet,<br /> 
                consectetur adipiscing elit ut <br />
                aliquam, purus sit amet luctus venenatis</p>
            </div>
        </PersonInside>
    </Person>
</MainContainer>
</>
  )
}

export default NavbarComp




