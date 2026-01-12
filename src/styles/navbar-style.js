import styled from "styled-components";
export const MainContainer = styled.div`
    width: 85%;
    margin: 0 auto;
`
export  const NavbarContainer = styled.div`
    display: flex;
    margin-top: 47px;
    
`

export const NavbarLeft = styled.div`
    flex: 1;
`
export const NavbarRight = styled.div`
    flex: 3;
    display: flex;
    justify-content: space-between;
`

export const NavbarLeftH1 = styled.h1`
    color: #2F2E2E;
font-family: Barlow;
font-size: 42px;
font-style: normal;
font-weight: 600;
line-height: normal;
`

export const NavbarRightH5 = styled.h5`
    color: #2F2E2E;
text-align: center;
font-family: Inter;
font-size: 20px;
font-style: normal;
font-weight: 400;
line-height: normal;
`

export const NavbarImg = styled.img`
width: 24.998px;
height: 21.481px;
`
export const BgInside = styled.div`
    width: 691px;
    height: 550px;
    background: linear-gradient(91deg, rgba(244, 246, 245, 0.90) -7.89%, rgba(255, 255, 255, 0.90) 132.55%);
   display: flex;
   flex-direction: column;
    justify-content: center;
    align-items: center;
    padding-left: 100px;
`

export const OurServices = styled.div`
    display: grid;
    grid-template-areas: "auto auto auto";
`

export const Planning = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    margin-top: 25px;
    margin-bottom: 50px;
`
export const Planningh5 = styled.h5`
    color: #2F2E2E;
text-align: center;
font-family: "Playfair Display";
font-size: 27px;
font-style: normal;
font-weight: 900;
line-height: normal;
margin-bottom: 5px;
`

export const PlanningP = styled.p`
    color: #2F2E2E;
text-align: center;
font-family: "Playfair Display";
font-size: 16px;
font-style: normal;
font-weight: 400;
line-height: normal;
`

export const GridPictures = styled.div`
    display: grid;
    grid-template-areas: "auto auto auto";
    gap: 120px;
    margin-bottom: 60px;
`

export const Person = styled.div`
    display: grid;
    grid-template-areas: "auto auto";
    align-items: center;
    gap: 160px;
    margin-bottom: 60px;
`

export const PersonInside = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
`

