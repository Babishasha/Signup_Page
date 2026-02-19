import React, { useState } from 'react'
import './Signup.css'

const Signup = () => {
    let [signup,setSignUp]=useState({
        userName:"",
        email:"",
        mobileNo:"",
        gender:"",
        skills:[],
        password:""
    })

    function handleInput(e){
        // console.log(e.target);

        if(e.target.type=="checkbox"){
          console.log("This is for checkbox");  

          let index=signup.skills.findIndex(ele=>ele==e.target.value)
          console.log(index);
          
          if(index==-1){
          signup.skills.push(e.target.value)

          setSignUp({...signup,skills:signup.skills})
        }else{
          signup.skills.splice(index,1)
          setSignUp({...signup,skills:signup.skills})
        }
      } else{
          console.log("This is for other input boxes"); 

           setSignUp({...signup, [e.target.name]:e.target.value})
        }
    }

    function handlesubmit(e){
        e.preventDefault()

        console.log(signup);
        setSignUp({
            userName:"",
            email:"",
            mobileNo:"",
            gender:"",
            skills:"",
            password:""
        })  
    }

  return (
    <div className='sign'>
      <form onSubmit={handlesubmit}>
        <input type="text" placeholder='Enter a username' name='userName' value={signup.userName} onInput={handleInput}/> <br /> <br />
        <input type="email" placeholder='Enter a email' name='email' value={signup.email} onInput={handleInput}/> <br /> <br />
        <input type="tel" placeholder='Enter a mobile number' name='mobileNo' value={signup.mobileNo} onInput={handleInput}/> <br /> <br />

        <label htmlFor="">Enter a gender</label> <br />
        <input type="radio" name='gender' onInput={handleInput} value="male"/> <label htmlFor="">Male</label>
        <input type="radio" name='gender' onInput={handleInput} value="female"/> <label htmlFor="">Female</label>
        <input type="radio" name='gender' onInput={handleInput} value="others"/> <label htmlFor="">Others</label> <br /> <br />

        <label htmlFor="">Enter a skills</label>  <br />
        <input type="checkbox" name='skills' value="HTML" onInput={handleInput}/> <label htmlFor="">HTML</label> 
        <input type="checkbox" name='skills' value="CSS" onInput={handleInput}/> <label htmlFor="">CSS</label> 
        <input type="checkbox" name='skills' value="JS" onInput={handleInput}/> <label htmlFor="">JS</label>   
        <input type="checkbox" name='skills' value="React" onInput={handleInput}/> <label htmlFor="">React</label> 
        <input type="checkbox" name='skills' value="Java" onInput={handleInput}/> <label htmlFor="">Java</label> <br /> <br />

        <input type="password" placeholder='Enter a password' name='password' value={signup.password} onInput={handleInput} /> <br /> <br />
        <button>Submit</button>
      </form>
    </div>
  )

}

export default Signup
