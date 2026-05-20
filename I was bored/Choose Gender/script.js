
const Input = document.querySelector('#gender')
const submit = document.querySelector('#submit')
const message = document.getElementById('text')
const Container = document.querySelector('.Container')

Input.addEventListener('change',function(event){
    const choice = event.target.value;
    
    if (choice === "Agender"){
        submit.hidden = true
        message.textContent = "Why do u exist?"
    }
    if (choice === 'male'){
        submit.hidden = false
         message.textContent = ""
    }
    if (choice === 'female'){
        submit.hidden = false
         message.textContent = ""
    }
    if (choice === 'genderfluid'){
        submit.hidden = true
         message.textContent = ""
    }
    if (choice === "Nonbinary"){
        submit.hidden = true
        message.textContent = ""
    }
    if (choice === "Bigender"){
        submit.hidden = true;
        message.textContent = "You can only choose one vro🥀"
    }
    if (choice === "Omnigender"){
        submit.hidden = true;
        message.textContent = "you didn’t choose a gender, you chose the entire character customization screen 😭"
    }
    if (choice === "Mirrorgender"){
        submit.hidden = false;
        message.textContent = "I know you act gay in front of the homies "
    }
    if (choice === "sigma"){
        submit.hidden = true
        message.textContent = "You are not tuff lil bro 🥀"
    }
    if (choice === "alpha"){
        submit.hidden = true
        message.textContent = "alpha aint any better than sigma 💔"
    }
    if (choice === "TransgenderMale"){
        submit.hidden = true
        message.textContent = "wait i thought you were just acting gay(shut up i know its the same as the last one idc)"
    }
    if (choice === "TransgenderFemale"){
        submit.hidden = true
        message.textContent = "if i identify as a female would you go out with me?"
    }
    if (choice === "ligma"){
        submit.hidden = true
        message.textContent = "whats a ligma?"
    }
    if (choice === "Beta"){
        submit.hidden = false
        message.textContent = "i appreciete your humble opinion about yourself"
    }
    if (choice === "Omega"){
        submit.hidden = true
        message.textContent = "i dont know what to type here"
    }
    if (choice === "Skibidi"){
        submit.hidden = true
        message.textContent = "get off the ipad kid 💔"
    }
    if (choice === "SkibidiToilet"){
        submit.hidden = true
        message.textContent = "skibidi Toilet is NOT tuff 💔"
    }
    if (choice === "CameraMan"){
        submit.hidden = false
        message.textContent = "you are NOT him bro 🥀"
    }
    if (choice === "AttackHelicopter"){
        submit.hidden = false
        message.textContent = "🚁"
    }
    if (choice === "Other"){
        submit.hidden = false
        message.textContent = ""
    }
    if (choice === "other2"){
        submit.hidden = false
        message.textContent = "🚡🚡🚡"
    }
     if (choice === "None"){
        submit.hidden = false
        message.textContent = "wdym none 😭"
    }
     if (choice === "All"){
        submit.hidden = false
        message.textContent = ""
    } if (choice === "Some"){
        submit.hidden = false
        message.textContent = ""
    }
     if (choice === "Prefer"){
        submit.hidden = false
        message.textContent = ""
    }
     if (choice === "PreferNot"){
        submit.hidden = false
        message.textContent = ""
    }
     if (choice === "complicated"){
        submit.hidden = false
        message.textContent = "whats so complicated? im just asking if u have a pole or a hole"
    }
    if (choice === "Notcomplicater"){
        submit.hidden = false
        message.textContent = ""
    }

    
})

