const submit = document.getElementById('submit');
    const obj = {
        'key1': "ABCDEFGHIJKLMNOPQRSTUVWXYZ",//26
        'key2': "abcdefghijklmnopqrstuvwxyz",//26
        'key3': "0123456789", //10
        'key4': "!@#$%^&*-;:?~" //13
    }

    const lengthInput = document.querySelector(".length");
    const lengthValue= document.getElementById("lengthValue");
    lengthValue.textContent = lengthInput.value;
    lengthInput.addEventListener("input", function(){
        lengthValue.textContent = this.value;
    })
    
    submit.addEventListener('click',function(e){
        const length = document.querySelector(".length").value;
        console.log(length)

        const key1 = document.querySelector(".key1");
        const key2 = document.querySelector(".key2");
        const key3 = document.querySelector(".key3");
        const key4 = document.querySelector(".key4");
        
        const obj2 = {
            'key1': key1.checked,
            'key2': key2.checked,
            'key3': key3.checked,
            'key4': key4.checked
        }

        let str = 'key1';
        let password = '';

        for (let i = 1; i <= length; i++) {

            function passwordGenerator(){

                let newstr = str.slice(0, 3);
                
                function random() {
                    let a = Math.floor(Math.random() * 4 + 1);
                    return a;
                }

                let a = random();
                newstr += a;

                if (obj2[newstr] === true) {
                    password += obj[newstr][Math.floor(Math.random() * 10)];
                    return 0;
                }
                else{
                    passwordGenerator();
                }
            }
            passwordGenerator();
        }

        const outputPassword = document.getElementsByClassName("output")
        outputPassword[0].value = password;
    })