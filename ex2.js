var g=0;var k=-1;
    var q=localStorage.getItem("g");
    if(q==null){
        localStorage.setItem("g",g);
    }
    window.onload=function(){
        g=localStorage.getItem("g");
        document.getElementById("t").innerHTML="";
        var da=localStorage.getItem("table");
        var data=JSON.parse(da);
        if (data!= null){
        for(var i=0;i<data.length;i++){
            var d=data[i];
            document.getElementById("t").innerHTML+= '<tr><td>'+d.name+'</td><td>'+d.num+'</td><td>'+d.e+'</td><td><input type="submit"  onclick="edit(this)"  value="Edit" name="e"><input type="submit" value="Delete" name="d" onclick="deleterow(this)"></td></tr>';
        }}
    };
    document.getElementById("f").addEventListener("submit",function(event){
        event.preventDefault();
        
        if(event.submitter.name=="s"){
        var name=document.getElementById("N").value;
        var num=document.getElementById("num").value;
        var e=document.getElementById("e").value;
        var phoneno = /^\d{10}$/;
        if(!name||!num||!e){
            alert("Enter value");
        }
        

        
        else if(num.match(phoneno)){
           
           var dat=localStorage.getItem("table");
           var data;
           if(dat==null)
                data={};
            else{
                data=JSON.parse(dat);
            }
            if(data.length>g){
                g=data.length;
            }
           var a=0;var i;
           for( i=0;i<data.length;i++){
             var x=data[i];
            if(x.num==num){
                a=1;
                break;
            }
           }
           if(a==0 && k==-1){
            var d={};
           d["name"]=name;
           d["num"]=num;
           d["e"]=e;
           d["ed"]=false;
           d["id"]=g;
           g=g+1;
           data.push(d);
           
        }
        else if(a==1 && data[i].ed==true){
            data[i].name=name;
            data[i].num=num;
            data[i].e=e;
            data[i].ed=false;
            k=-1;
        }
        else if(k!=-1){
            for( i=0;i<data.length;i++){
             var x=data[i];
            if(x.id==k){
                data[i].name=name;
                data[i].num=num;
                data[i].e=e;
                data[i].ed=false;
                k=-1;
                break;
            }

            }
            if(k!=-1)
                k=-1;
        }
        document.getElementById("t").innerHTML="";
            for(var i=0;i<data.length;i++){
                var x=data[i];
                document.getElementById("t").innerHTML+= '<tr><td>'+x.name+'</td><td>'+x.num+'</td><td>'+x.e+'</td><td><input type="submit"  onclick="edit(this)"  value="Edit" name="e"><input type="submit" value="Delete" name="d" onclick="deleterow(this)"></td></tr>';
            }
            dat=JSON.stringify(data);
            localStorage.setItem("table",dat);
        }
        else{
            alert("Invalid mobile no.")
        }
        document.getElementById("N").value="";
        document.getElementById("num").value="";
        document.getElementById("e").value="";
        }
       
    });
    function deleterow(button){
        if(k==-1){
        var dat;
        let row=button.parentNode.parentNode;
        var c=row.cells[1].innerHTML;
        var da=localStorage.getItem("table");
        var data=JSON.parse(da);
        for(var i=0;i<data.length;i++){
            var d=data[i];
            if(d.num==c){
                data.splice(i,1);
                dat=JSON.stringify(data);
                localStorage.setItem("table",dat);
                break;
            }
        }
        
        row.parentNode.removeChild(row);
        }
        
    }
    function edit(button){
        
        var dat;
        let row=button.parentNode.parentNode;
        var c=row.cells[1].innerHTML;
        var da=localStorage.getItem("table");
        var data=JSON.parse(da);
        for(var i=0;i<data.length;i++){
            var d=data[i];
            if(d.num==c){
                document.getElementById("N").value=d.name;
                document.getElementById("e").value=d.e;
                document.getElementById("num").value=d.num;
                d.ed=true;
                k=d.id;
                dat=JSON.stringify(data);
                localStorage.setItem("table",dat);
                break;
            }
        }
        
        
        
    }