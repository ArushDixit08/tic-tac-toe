var result=document.getElementById('result');

var toggleplayer='X';


document.getElementById('gamearea').style.display='none';

function submitbutton()
{ if(document.getElementById('p1').value &&document.getElementById('p2').value ){
    playerone = document.getElementById('p1').value;
    playertwo = document.getElementById('p2').value;
    document.getElementById('gamearea').style.display='block';
    document.getElementById('namebox').style.display='none';
}else{
    alert("please enter player names");
}
}

function playmove(button){
    if(!document.getElementById(button).innerHTML){
    document.getElementById(button).innerHTML=toggleplayer;
    checktoggle();
    setTimeout(function(){checkwin_or_tie()},1);
    }
}
function checktoggle(){
     if(toggleplayer==='X'){
        toggleplayer='O';
    }else if(toggleplayer==='O'){
        toggleplayer='X';
    }

}   

function checkwin_or_tie(){
    var b1 = document.getElementById('b1').innerHTML;
    var b2 = document.getElementById('b2').innerHTML;
    var b3 = document.getElementById('b3').innerHTML;
    var b4 = document.getElementById('b4').innerHTML;
    var b5 = document.getElementById('b5').innerHTML;
    var b6 = document.getElementById('b6').innerHTML;
    var b7 = document.getElementById('b7').innerHTML;
    var b8 = document.getElementById('b8').innerHTML;
    var b9 = document.getElementById('b9').innerHTML;
    if((b1 === 'X' && b2 === 'X' && b3 === 'X')||(b4 === 'X' && b5 === 'X' && b6 === 'X')||(b7 === 'X' && b8 === 'X' && b9 === 'X')||(b1 === 'X' && b4 === 'X' && b7 === 'X')||(b2 === 'X' && b5 === 'X' && b8 === 'X')||(b3 === 'X' && b6 === 'X' && b9 === 'X')||(b1 === 'X' && b5 === 'X' && b9 === 'X')||(b3 === 'X' && b5 === 'X' && b7 === 'X')){
        alert(playerone +" wins");
        reset();
    }
    else if((b1 === 'O' && b2 === 'O' && b3 === 'O')||(b4 === 'O' && b5 === 'O' && b6 === 'O')||(b7 === 'O' && b8 === 'O' && b9 === 'O')||(b1 === 'O' && b4 === 'O' && b7 === 'O')||(b2 === 'O' && b5 === 'O' && b8 === 'O')||(b3 === 'O' && b6 === 'O' && b9 === 'O')||(b1 === 'O' && b5 === 'O' && b9 === 'O')||(b3 === 'O' && b5 === 'O' && b7 === 'O')){
        alert(playertwo+" wins");
        reset();
    }
    else if(b1 && b2 && b3 && b4 && b5 && b6 && b7 && b8 && b9){
        alert("Match Tie");
        reset();
    }
}

function reset(){
    document.getElementById('b1').innerHTML = "";
    document.getElementById('b2').innerHTML = "";
    document.getElementById('b3').innerHTML = "";
    document.getElementById('b4').innerHTML = "";
    document.getElementById('b5').innerHTML = "";
    document.getElementById('b6').innerHTML = "";
    document.getElementById('b7').innerHTML = "";
    document.getElementById('b8').innerHTML = "";
    document.getElementById('b9').innerHTML = "";
    toggleplayer = 'X';
}


