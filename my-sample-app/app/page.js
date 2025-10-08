'use client'
import React, { useEffect, useState } from "react";
import * as XLSX from 'xlsx';

function Home() {
  const [data, setData] = useState([]);
  const [g, setG] = useState(0);
  const [k, setK] = useState(-1);

  useEffect(() => {
    // Load data from localStorage when component mounts
    const storedData = JSON.parse(localStorage.getItem("table")) || [];
    setData(storedData);
    setG(parseInt(localStorage.getItem("g")) || 0);
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    const name = document.getElementById("N").value;
    const num = document.getElementById("num").value;
    const e = document.getElementById("e").value;
    const phoneno = /^\d{10}$/;

    if (!name || !num || !e) {
      alert("Enter all fields");
      return;
    }

    if (!num.match(phoneno)) {
      alert("Invalid mobile no.");
      return;
    }

    const newData = [...data];
    let found = false;
    if(k!=-1){
    newData.forEach((item,index) => {
      if (item.id === k) {
        newData[index] = { ...item, name,num,e, ed: false };
        found = true;
        setK(-1);
      }
    });}

    else if (!found && k === -1) {
      newData.push({
        name,
        num,
        e,
        ed: false,
        id: g,
      });
      setG(g + 1);
    }

    localStorage.setItem("table", JSON.stringify(newData));
    localStorage.setItem("g", g + 1);
    setData(newData);

    document.getElementById("N").value = "";
    document.getElementById("num").value = "";
    document.getElementById("e").value = "";
  };

  const edit = (index) => {
    const newData = [...data];
    newData[index].ed = true;
    setK(newData[index].id);
    setData(newData);
    document.getElementById("N").value = data[index].name;
    document.getElementById("num").value = data[index].num;
    document.getElementById("e").value = data[index].e;
  };

  const deleteRow = (index) => {
    const newData = [...data];
    newData.splice(index, 1);
    localStorage.setItem("table", JSON.stringify(newData));
    setData(newData);
  };

 /* const handleExport=()=>{
    var newdata=[...data];
    const toxml=()=>{
      let xmlstring='<?xml version="1.0" encoding="UTF-8"?>\n';
      xmlstring+='<table>\n';
      xmlstring+='<row>\n';
        xmlstring+=`<cell>NAME</cell>\n`;
        xmlstring+=`<cell>MOBILE NO.</cell>\n`;
        xmlstring+=`<cell>EMAIL</cell>\n`; 
        xmlstring+='</row>\n';
      newdata.forEach((row)=>{
        xmlstring+='<row>\n';
        xmlstring+=`<cell>${row.name}</cell>\n`;
        xmlstring+=`<cell>${row.num}</cell>\n`;
        xmlstring+=`<cell>${row.e}</cell>\n`; 
        xmlstring+='</row>\n';       
      });
      xmlstring+='</table>'
      return xmlstring;
    };
    const downloadxml=(xmlstring)=>{
      const blob=new Blob([xmlstring],{type:'application/xml'});
      const url=URL.createObjectURL(blob);
      const a=document.createElement('a');
      a.href=url;
      a.download='table.xml';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);

    };
    const xmlstring=toxml();
    downloadxml(xmlstring);
  };*/
  const handleExport=()=>{
    var newData=[...data];
    var newdata=[];
    newData.forEach((item)=>{
      newdata.push({'NAME':item.name,'MOBILE NO.':item.num,'EMAIL':item.e});
    });
    
    const exporttoxls=()=>{
      const filetype='application/vnd.ms-excel';
      const filename='table.xls';
      const ws=XLSX.utils.json_to_sheet(newdata);
      const wb=XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb,ws,'Sheet 1');
      const excelbuffer=XLSX.write(wb,{booktype:'xls',type:'array'});
      const blob=new Blob([excelbuffer],{type:filetype});
      const url=URL.createObjectURL(blob);
      const a=document.createElement('a');
      a.href=url;
      a.download=filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

    };
    exporttoxls();
  };

  return (
<form id="f">
      <label>Enter name:</label><br />
      <input id="N" type="text" /><br />
      <label>Enter mobile no.:</label><br />
      <input id="num" type="text" /><br />
      <label>Enter email:</label><br />
      <input id="e" type="text" /><br /><br />
      <input type="submit" value="Submit" name="s" onClick={handleSubmit}/><br /><br />
      <button onClick={handleExport}>Export</button>
      <br />
      <br />
      <table border="1">
        <thead>
          <tr>
            <th>Name</th>
            <th>Mobile no.</th>
            <th>Email</th>
            <th>Options</th>
          </tr>
        </thead>
        <tbody>
          {data.map((d, index) => (
            <tr key={index}>
              <td>{d.name}</td>
              <td>{d.num}</td>
              <td>{d.e}</td>
              <td>
                <input
                  type="button"
                  onClick={() => edit(index)}
                  value="Edit"
                  name="e"
                />
                <input
                  type="button"
                  onClick={() => deleteRow(index)}
                  value="Delete"
                  name="d"
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </form>
  );
}
export default Home;
  /*
 const [k, setK] = useState(-1);
 const [data, setData] = useState([]);
 useEffect(()=>{
  const storedData=JSON.parse(localStorage.getItem("images"));
  if(storedData){
  setData(storedData);}
 },[]);
 const submitimg=(event)=>{
  event.preventDefault();
  
  
   var file=document.getElementById("imgs").files[0];
   var reader=new FileReader();
   reader.readAsDataURL(file);
   var i;
   reader.onload=function(){
    i=reader.result;
   };
   var newdata=[...data];
   if(k==-1){
   newdata.push(i);
   
   }
   else{
    newdata[k]=i;
    setK(-1);
   }
   setData(newdata);
   localStorage.setItem("images",JSON.stringify(newdata));
 }
 const delimg=(index)=>{
  var newdata=[...data];
  newdata.splice(index, 1);
  localStorage.setItem("images", JSON.stringify(newdata));
  setData(newdata);
 }
 const editimg=(index)=>{
  document.getElementById("imgs").files[0]=data[index];
  setK(index);
 }
 return(
  <form onSubmit={submitimg}>
    <input type="file" id="imgs" accept="image/*"></input>
    <br/>
    <input type="submit" value="Submit" ></input>
    <br/><br/>
    <table border="1">
      <thead>
      <tr>
        <th>Image</th>
        <th>Options</th>
      </tr>
      </thead>
      <tbody>
        {
          
          data.map((d,index)=>(
            <tr>
              <td><img src={d} width="50px"/></td>
              <td>
              <input
                  type="button"
                  onClick={() => editimg(index)}
                  value="Edit"
                  name="e"
                />
                <input
                  type="button"
                  onClick={() => delimg(index)}
                  value="Delete"
                  name="d"
                />
              </td>
            </tr>

          ))
        }
      </tbody>
    </table>
  </form>
 );
}

export default Home;*/
/*
const [k, setK] = useState(-1);  // State to manage the index of the image being edited
  const [data, setData] = useState([]);  // State to store the array of image data

  // useEffect to load data from localStorage on component mount
  useEffect(() => {
    const storedData = JSON.parse(localStorage.getItem("images"));
    if (storedData) {
      setData(storedData);
    }
  }, []);

  // Function to handle form submission (uploading image)   __//Asynchronous Handling:__
  const submitimg = (event) => {
    event.preventDefault();
  
    var file = document.getElementById("imgs").files[0];
    var reader = new FileReader();
  
    reader.onload = function() {
      var imageData = reader.result;  // Read the loaded image data
      var newdata = [...data];  // Create a copy of the current state data array
      
      if (k === -1) {
        newdata.push(imageData);  // Push new image data if k is -1 (new image)
      } else {
        newdata[k] = imageData;   // Replace image data if k is a valid index (editing)
        setK(-1);  // Reset k to -1 after editing
        document.getElementById("ed").style.display="none";
      }
  
      setData(newdata);  // Update the state with the new data array
      localStorage.setItem("images", JSON.stringify(newdata));  // Update localStorage
    };
  
    // Start reading the file as data URL
    reader.readAsDataURL(file);
  };

  // Function to delete an image from the array
  const delimg = (index) => {
    if(k==-1){
    var newdata = [...data];
    newdata.splice(index, 1);  // Remove the image at specified index
    localStorage.setItem("images", JSON.stringify(newdata));
    setData(newdata);          // Update state with new data
    }
  };

  // Function to edit an image (set k to the index of the image being edited)
  const editimg = (index) => {
    //document.getElementById("imgs").files[0] = data[index];
    setK(index);  // Set k to index of image being edited
    document.getElementById("edimg").src=data[index];
    document.getElementById("ed").style.display="block";
  };

  return (
    <form onSubmit={submitimg}>
      <input type="file" id="imgs" accept="image/*"></input>
      <br />
      <input type="submit" value="Submit" ></input>
      <br /><br />
      <table border="1">
        <thead>
          <tr>
            <th>Image</th>
            <th>Options</th>
          </tr>
        </thead>
        <tbody>
          {
            data.map((d, index) => (
              <tr key={index}>
                <td><img src={d} width="150px" /></td>
                <td>
                  <input
                    type="button"
                    onClick={() => editimg(index)}
                    value="Edit"
                    name="e"
                  />
                  <input
                    type="button"
                    onClick={() => delimg(index)}
                    value="Delete"
                    name="d"
                  />
                </td>
              </tr>
            ))
          }
        </tbody>
      </table>
      <div id="ed">
        <br/>
        Image being edited:
        <img src="" width="100px" id="edimg"></img>
      </div>
    </form>
  );
};

export default Home;*/






















