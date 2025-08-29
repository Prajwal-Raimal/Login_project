import "../Login & Signup/Loginsignup.css";
import Fb from "../Assest/fb.png";
import Gp from "../Assest/gp.png";
import Tw from "../Assest/tw.png";

import { useNavigate } from "react-router-dom";
import React, { useRef } from "react";
import { useState } from "react";




function Loginsignup() {
  const loginRef = useRef();
  const signupRef = useRef();
  const toggleRef = useRef();

  const navigate = useNavigate();
  const Welcomenav = useNavigate();
  const signnav = useNavigate();

  function HandleSignup() {
    if (loginRef.current && signupRef.current && toggleRef.current) {
      loginRef.current.style.left = "-400px";
      signupRef.current.style.left = "50px";
      toggleRef.current.style.left = "110px";
     
    }
  }

  function HandleLogin() {
    if (loginRef.current && signupRef.current && toggleRef.current) {
      loginRef.current.style.left = "50px";
      signupRef.current.style.left = "450px";
      toggleRef.current.style.left = "0px";
      
    }
  }

  function HandleWelcome(e) {
    e.preventDefault();

    var user = document.getElementById("user").value;
    var pass = document.getElementById("pass").value;
    var logincheckbox = document.getElementById("logincheckbox").checked;

    var arruser = [...user];
    var checkup;
    var checklow;
    var checksp;

    var arrpass = [...pass];
    var uppass;
    var lopass;
    var num;

    //  Login user id logic section
    if (user == "" || pass == "") {
      alert("Hey there! All fields need to be filled before Login.");
    } else if (!logincheckbox) {
      alert("Please Fill Remember password");
    }

    if (arruser.includes(" ")) {
      alert("spaces are not allowed in User Id");
      return;
    }

    if (arruser.length < 5) {
      alert("User Id must be at least 5 characters long.");
      return;
    }

    if (arruser.length > 15) {
      alert("User Id must not be longer than 15 characters.");
      return;
    }

    for (var a = 0; a < arruser.length; a++) {
      if (
        arruser[a] == "A" ||
        arruser[a] == "B" ||
        arruser[a] == "C" ||
        arruser[a] == "D" ||
        arruser[a] == "E" ||
        arruser[a] == "F" ||
        arruser[a] == "G" ||
        arruser[a] == "H" ||
        arruser[a] == "I" ||
        arruser[a] == "J" ||
        arruser[a] == "K" ||
        arruser[a] == "L" ||
        arruser[a] == "M" ||
        arruser[a] == "N" ||
        arruser[a] == "O" ||
        arruser[a] == "P" ||
        arruser[a] == "Q" ||
        arruser[a] == "R" ||
        arruser[a] == "S" ||
        arruser[a] == "T" ||
        arruser[a] == "U" ||
        arruser[a] == "V" ||
        arruser[a] == "W" ||
        arruser[a] == "X" ||
        arruser[a] == "Y" ||
        arruser[a] == "Z"
      ) {
        checkup = true;
        break;
      }
    }

    if (checkup !== true) {
      alert(
        "User id must contain at least one uppercase letter. EX: A, B, C etc..."
      );
      return;
    }

    for (var b = 0; b < arruser.length; b++) {
      if (
        arruser[b] == "a" ||
        arruser[b] == "b" ||
        arruser[b] == "c" ||
        arruser[b] == "d" ||
        arruser[b] == "e" ||
        arruser[b] == "f" ||
        arruser[b] == "g" ||
        arruser[b] == "h" ||
        arruser[b] == "i" ||
        arruser[b] == "j" ||
        arruser[b] == "k" ||
        arruser[b] == "l" ||
        arruser[b] == "m" ||
        arruser[b] == "n" ||
        arruser[b] == "o" ||
        arruser[b] == "p" ||
        arruser[b] == "q" ||
        arruser[b] == "r" ||
        arruser[b] == "s" ||
        arruser[b] == "t" ||
        arruser[b] == "u" ||
        arruser[b] == "v" ||
        arruser[b] == "w" ||
        arruser[b] == "x" ||
        arruser[b] == "y" ||
        arruser[b] == "z"
      ) {
        checklow = true;
        break;
      }
    }

    if (checklow !== true) {
      alert(
        "User id must contain at least one lowercase letter. Ex: a, b, c etc.."
      );
      return;
    }

    var specialuser = [
      "!",
      "@",
      "$",
      "%",
      "^",
      "&",
      "*",
      "(",
      ")",
      "-",
      "=",
      "+",
      "[",
      "]",
      "{",
      "}",
      "|",
      "\\",
      ":",
      ";",
      "<",
      ">",
      ",",
      "?",
      "/",
      "`",
      "~",
    ];

    for (var c = 0; c < arruser.length; c++) {
      if (specialuser.includes(arruser[c])) {
        checksp = false;
        break;
      }
    }

    if (checksp == false) {
      alert(
        "User ID cannot contain any special symbols. user Id con only contain letters, number, underscore (_), and dots(.) ."
      );
      return;
    }

    // Login password logic section

    if (arrpass.length < 8) {
      alert("Password must be at least 8 characters");
      return;
    }

    if (arrpass.length > 20) {
      alert("password must not be more than 20 characters long.");
      return;
    }

    for (var c = 0; c < arrpass.length; c++) {
      if (
        arrpass[c] == "A" ||
        arrpass[c] == "B" ||
        arrpass[c] == "C" ||
        arrpass[c] == "D" ||
        arrpass[c] == "E" ||
        arrpass[c] == "F" ||
        arrpass[c] == "G" ||
        arrpass[c] == "H" ||
        arrpass[c] == "I" ||
        arrpass[c] == "J" ||
        arrpass[c] == "K" ||
        arrpass[c] == "L" ||
        arrpass[c] == "M" ||
        arrpass[c] == "N" ||
        arrpass[c] == "O" ||
        arrpass[c] == "P" ||
        arrpass[c] == "Q" ||
        arrpass[c] == "R" ||
        arrpass[c] == "S" ||
        arrpass[c] == "T" ||
        arrpass[c] == "U" ||
        arrpass[c] == "V" ||
        arrpass[c] == "W" ||
        arrpass[c] == "X" ||
        arrpass[c] == "Y" ||
        arrpass[c] == "Z"
      ) {
        uppass = true;
        break;
      }
    }

    if (uppass !== true) {
      alert("Password must contain at least one uppercase letter.");
      return;
    }

    for (var d = 0; d < arrpass.length; d++) {
      if (
        arrpass[d] == "a" ||
        arrpass[d] == "b" ||
        arrpass[d] == "c" ||
        arrpass[d] == "d" ||
        arrpass[d] == "e" ||
        arrpass[d] == "f" ||
        arrpass[d] == "g" ||
        arrpass[d] == "h" ||
        arrpass[d] == "i" ||
        arrpass[d] == "j" ||
        arrpass[d] == "k" ||
        arrpass[d] == "l" ||
        arrpass[d] == "m" ||
        arrpass[d] == "n" ||
        arrpass[d] == "o" ||
        arrpass[d] == "p" ||
        arrpass[d] == "q" ||
        arrpass[d] == "r" ||
        arrpass[d] == "s" ||
        arrpass[d] == "t" ||
        arrpass[d] == "u" ||
        arrpass[d] == "v" ||
        arrpass[d] == "w" ||
        arrpass[d] == "x" ||
        arrpass[d] == "y" ||
        arrpass[d] == "z"
      ) {
        lopass = true;
        break;
      }
    }

    if (lopass !== true) {
      alert("Password must contain at least one lowercase letter.");
      return;
    }

    if (arrpass.includes(" ")) {
      alert("Password cannot contain spaces.");
      return;
    }

    var char = [
      "!",
      "@",
      "#",
      "$",
      "%",
      "^",
      "&",
      "*",
      "(",
      ")",
      "-",
      "_",
      "=",
      "+",
      "[",
      "]",
      "{",
      "}",
      "|",
      "\\",
      ":",
      ";",
      "<",
      ">",
      ",",
      "?",
      "/",
      "`",
      "~",
      ".",
    ];

    var spchar = false;

    for (var h = 0; h < arrpass.length; h++) {
      if (char.includes(arrpass[h])) {
        spchar = true;
        break;
      }
    }

    if (spchar == false) {
      alert("Password must contain at least one special character.");
      return;
    }

    for (var f = 0; f < arrpass.length; f++) {
      if (arrpass[f] >= "0" && arrpass[f] <= "9") {
        num = true;
      }
    }

    if (num !== true) {
      alert("password must have at least one number.");
      return;
    }

    //  else part
    else {
      alert("login Successful!");
      document.getElementById("user").value = "";
      document.getElementById("pass").value = "";
      document.getElementById("logincheckbox").checked = false;
      Welcomenav("/Welcome");
    }
  }

  function Signupbtn(e) {
    e.preventDefault(); // Prevent form submission

    const signuser = document.getElementById("signuser").value.trim();
    const signemail = document.getElementById("signemail").value.trim();
    const signpass = document.getElementById("signpass").value.trim();
    const checkbox = document.getElementById("checkbox").checked;

    var newuser = [...signuser];
    var userupper;
    var userlower;
    var userspecial;

    var newemail = [...signemail];
    var email;
    var specialemail;

    var newpass = [...signpass];
    var checkpassup;
    var checkpasslo;
    var passspecial;
    var passnum;

    // signup user id logic section

    if (signuser === "" || signemail === "" || signpass === "") {
      alert("Hey there! All fields need to be filled before signing up.");
      return;
    } else if (!checkbox) {
      alert("Please agree to the terms & conditions.");
      return;
    }

    if (newuser.length < 5) {
      alert("User Id must be at least 5 characters long.");
      return;
    }

    if (newuser.length > 15) {
      alert("User Id must not be longer than 15 characters.");
      return;
    }

    for (var u = 0; u < newuser.length; u++) {
      if (
        newuser[u] == "A" ||
        newuser[u] == "B" ||
        newuser[u] == "C" ||
        newuser[u] == "D" ||
        newuser[u] == "E" ||
        newuser[u] == "F" ||
        newuser[u] == "G" ||
        newuser[u] == "H" ||
        newuser[u] == "I" ||
        newuser[u] == "J" ||
        newuser[u] == "K" ||
        newuser[u] == "L" ||
        newuser[u] == "M" ||
        newuser[u] == "N" ||
        newuser[u] == "O" ||
        newuser[u] == "P" ||
        newuser[u] == "Q" ||
        newuser[u] == "R" ||
        newuser[u] == "S" ||
        newuser[u] == "T" ||
        newuser[u] == "U" ||
        newuser[u] == "V" ||
        newuser[u] == "W" ||
        newuser[u] == "X" ||
        newuser[u] == "Y" ||
        newuser[u] == "Z"
      ) {
        userupper = true;
        break;
      }
    }

    if (userupper !== true) {
      alert(
        "User id must contain at least one uppercase letter. EX: A, B, C etc..."
      );
      return;
    }

    for (var l = 0; l < newuser.length; l++) {
      if (
        newuser[l] == "a" ||
        newuser[l] == "b" ||
        newuser[l] == "c" ||
        newuser[l] == "d" ||
        newuser[l] == "e" ||
        newuser[l] == "f" ||
        newuser[l] == "g" ||
        newuser[l] == "h" ||
        newuser[l] == "i" ||
        newuser[l] == "j" ||
        newuser[l] == "k" ||
        newuser[l] == "l" ||
        newuser[l] == "m" ||
        newuser[l] == "n" ||
        newuser[l] == "o" ||
        newuser[l] == "p" ||
        newuser[l] == "q" ||
        newuser[l] == "r" ||
        newuser[l] == "s" ||
        newuser[l] == "t" ||
        newuser[l] == "u" ||
        newuser[l] == "v" ||
        newuser[l] == "w" ||
        newuser[l] == "x" ||
        newuser[l] == "y" ||
        newuser[l] == "z"
      ) {
        userlower = true;
        break;
      }
    }

    if (userlower !== true) {
      alert(
        "User id must contain at least one lowercase letter. Ex: a, b, c etc.."
      );
      return;
    }

    var specialChars = [
      "!",
      "@",
      "$",
      "%",
      "^",
      "&",
      "*",
      "(",
      ")",
      "-",
      "=",
      "+",
      "[",
      "]",
      "{",
      "}",
      "|",
      "\\",
      ":",
      ";",
      "<",
      ">",
      ",",
      "?",
      "/",
      "`",
      "~",
    ];

    for (var s = 0; s < newuser.length; s++) {
      if (specialChars.includes(newuser[s])) {
        userspecial = false;
        break;
      }
    }

    if (userspecial == false) {
      alert(
        "User ID cannot contain any special symbols. user Id con only contain letters, number, underscore (_), and dots(.) ."
      );
      return;
    }

    if (newuser.includes(" ")) {
      alert("spaces are not allowed in User Id");
      return;
    }

    // signup email logic section

    for (var a = 0; a < newemail.length; a++) {
      if (newemail[a] == "@") {
        email = true;
        break;
      }
    }

    if (email !== true) {
      alert("please enter @ in email field");
      return;
    }

    if (newemail.includes(" ")) {
      alert("Email cannot contain spaces.");
      return;
    }

    if (!newemail.includes(".")) {
      alert("please enter a valid email address");
      return;
    }

    if (newemail.length < 6) {
      alert("Email Id must be at least 6 chracters long.");
      return;
    }

    if (newemail.length > 25) {
      alert("Email Id must not be longer than 25 characters.");
      return;
    }

    var emailspecialChars = [
      "!",
      "$",
      "%",
      "^",
      "&",
      "*",
      "(",
      ")",
      "-",
      "=",
      "+",
      "[",
      "]",
      "{",
      "}",
      "|",
      "\\",
      ":",
      ";",
      "<",
      ">",
      ",",
      "?",
      "/",
      "`",
      "~",
    ];

    var specialemail = true;
    for (var e = 0; e < newemail.length; e++) {
      if (emailspecialChars.includes(newemail[e])) {
        specialemail = false;
        break;
      }
    }

    if (specialemail == false) {
      alert(
        "Special symbols are not allowed in Email Address. Use only letters, numbers, and periods."
      );
      return;
    }

    let emailUsername = signemail.split("@")[0];

    if (!signemail.endsWith("@gmail.com")) {
      alert("Please enter a valid email address ending with @gmail.com");
      return;
    }

    if (emailUsername.includes("..")) {
      alert("Email Id cannot contain consecutive periods.");
      return;
    }

    if (emailUsername.startsWith(".") || emailUsername.endsWith(".")) {
      alert("Email Id cannot start or end with a period.");
      return;
    }

    // signup password logic section

    if (newpass.length < 8) {
      alert("Password must be at least 8 characters");
      return;
    }

    if (newpass.length > 20) {
      alert("password must not be more than 20 characters long.");
      return;
    }

    for (var upperpass = 0; upperpass < newpass.length; upperpass++) {
      if (
        newpass[upperpass] == "A" ||
        newpass[upperpass] == "B" ||
        newpass[upperpass] == "C" ||
        newpass[upperpass] == "D" ||
        newpass[upperpass] == "E" ||
        newpass[upperpass] == "F" ||
        newpass[upperpass] == "G" ||
        newpass[upperpass] == "H" ||
        newpass[upperpass] == "I" ||
        newpass[upperpass] == "J" ||
        newpass[upperpass] == "K" ||
        newpass[upperpass] == "L" ||
        newpass[upperpass] == "M" ||
        newpass[upperpass] == "N" ||
        newpass[upperpass] == "O" ||
        newpass[upperpass] == "P" ||
        newpass[upperpass] == "Q" ||
        newpass[upperpass] == "R" ||
        newpass[upperpass] == "S" ||
        newpass[upperpass] == "T" ||
        newpass[upperpass] == "U" ||
        newpass[upperpass] == "V" ||
        newpass[upperpass] == "W" ||
        newpass[upperpass] == "X" ||
        newpass[upperpass] == "Y" ||
        newpass[upperpass] == "Z"
      ) {
        checkpassup = true;
        break;
      }
    }

    if (checkpassup !== true) {
      alert("Password must contain at least one uppercase letter.");
      return;
    }

    for (var lowerpass = 0; lowerpass < newpass.length; lowerpass++) {
      if (
        newpass[lowerpass] == "a" ||
        newpass[lowerpass] == "b" ||
        newpass[lowerpass] == "c" ||
        newpass[lowerpass] == "d" ||
        newpass[lowerpass] == "e" ||
        newpass[lowerpass] == "f" ||
        newpass[lowerpass] == "g" ||
        newpass[lowerpass] == "h" ||
        newpass[lowerpass] == "i" ||
        newpass[lowerpass] == "j" ||
        newpass[lowerpass] == "k" ||
        newpass[lowerpass] == "l" ||
        newpass[lowerpass] == "m" ||
        newpass[lowerpass] == "n" ||
        newpass[lowerpass] == "o" ||
        newpass[lowerpass] == "p" ||
        newpass[lowerpass] == "q" ||
        newpass[lowerpass] == "r" ||
        newpass[lowerpass] == "s" ||
        newpass[lowerpass] == "t" ||
        newpass[lowerpass] == "u" ||
        newpass[lowerpass] == "v" ||
        newpass[lowerpass] == "w" ||
        newpass[lowerpass] == "x" ||
        newpass[lowerpass] == "y" ||
        newpass[lowerpass] == "z"
      ) {
        checkpasslo = true;
        break;
      }
    }

    if (checkpasslo !== true) {
      alert("Password must contain at least one lowercase letter.");
      return;
    }

    var charpass = [
      "!",
      "@",
      "#",
      "$",
      "%",
      "^",
      "&",
      "*",
      "(",
      ")",
      "-",
      "_",
      "=",
      "+",
      "[",
      "]",
      "{",
      "}",
      "|",
      "\\",
      ":",
      ";",
      "<",
      ">",
      ",",
      "?",
      "/",
      "`",
      "~",
      ".",
    ];

    for (var p = 0; p < newpass.length; p++) {
      if (charpass.includes(newpass[p])) {
        passspecial = true;
        break;
      }
    }

    if (passspecial == false) {
      alert("Password must contain at least one special character (!@#$%^&*)");
      return;
    }

    if (newpass.includes(" ")) {
      alert("Password cannot contain spaces.");
      return;
    }

    for (var n = 0; n < newpass.length; n++) {
      if (newpass[n] >= "0" && newpass[n] <= "9") {
        passnum = true;
      }
    }

    if (passnum !== true) {
      alert("password must have at least one number.");
      return;
    }

    // else part
    else {
      alert("Signup Successful!");
      document.getElementById("signuser").value = "";
      document.getElementById("signemail").value = "";
      document.getElementById("signpass").value = "";
      document.getElementById("checkbox").checked = false;
      HandleLogin(); // Switch to login form
    }
  }

  return (
    <div className="hero">

      <div className="form-box">

        <div className="button-box">
          <div className="btn" ref={toggleRef}></div>
          <button className="toggle-btn" onClick={HandleLogin}>
            Login
          </button>
          <button className="toggle-btn" onClick={HandleSignup}>
            Sign Up
          </button>
        </div>

        <div className="social-icons">
          <img src={Fb} alt="" />
          <img src={Gp} alt="" />
          <img src={Tw} alt="" />
        </div>

        <form className="input-grout" id="login" ref={loginRef}>
          <input
            type="text"
            id="user"
            className="input-field"
            placeholder="User Id"
          />
          <input
            type="password"
            id="pass"
            className="input-field"
            placeholder="Password"
          />
          <input type="checkbox" className="check-box" id="logincheckbox" />
          <span>Remember Password</span>
          <button type="submit" className="submit-btn" onClick={HandleWelcome}>
            Login
          </button>
        </form>

        <form className="input-grout" id="signup" ref={signupRef}>
          <input
            type="text"
            className="input-field"
            placeholder="User Id"
            id="signuser"
          />
          <input
            type="text"
            className="input-field"
            placeholder="Email Id"
            id="signemail"
          />
          <input
            type="password"
            className="input-field"
            placeholder="Enter Password"
            id="signpass"
          />
          <input type="checkbox" className="check-box" id="checkbox" />
          <span>I agree to the terms & conditions</span>
          <button type="submit" className="submit-btn" onClick={Signupbtn}>
            Sign Up
          </button>
        </form>
        
      </div>

    </div>
  );
}

export default Loginsignup;
