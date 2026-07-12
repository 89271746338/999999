window.onload = function() {
    function displayPerson() {
        const initPerson = personGenerator.getPerson();
        
        document.getElementById('surnameOutput').innerText = initPerson.surname;
        document.getElementById('firstNameOutput').innerText = initPerson.firstName;
        document.getElementById('genderOutput').innerText = initPerson.gender;
        document.getElementById('birthYearOutput').innerText = initPerson.birthDate;
        document.getElementById('patronymicOutput').innerText = initPerson.patronymic;
        document.getElementById('professionOutput').innerText = initPerson.profession;
    }
    
    function clearPerson() {
        document.getElementById('surnameOutput').innerText = '—';
        document.getElementById('firstNameOutput').innerText = '—';
        document.getElementById('genderOutput').innerText = '—';
        document.getElementById('birthYearOutput').innerText = '—';
        document.getElementById('patronymicOutput').innerText = '—';
        document.getElementById('professionOutput').innerText = '—';
    }
    
    const generateBtn = document.getElementById('generateBtn');
    const clearBtn = document.getElementById('clearBtn');
    generateBtn.addEventListener('click', displayPerson);
    clearBtn.addEventListener('click', clearPerson);
    displayPerson();
};

