const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());//parse data
const fs = require("fs");//step 1 for saved data
function readUsers() {
    return JSON.parse(fs.readFileSync("users.json"));
}
function saveUsers(users) {
    fs.writeFileSync("users.json", JSON.stringify(users, null, 2));
}
let techniciens = JSON.parse(fs.readFileSync("users.json"));//step 2 for saved data
app.get('/', (request, response) => {
    response.send('Bonjour Techniciens !');
});
app.get('/users', (request, response) => {
    response.json(techniciens);
});
app.post('/users', (request, response) => {
    const user = request.body;
    const findUser = techniciens.find(u => Number(u.id) === Number(user.id));
    if (!findUser) {
        const newUser = {
            id: user.id,
            nom: user.nom,
            region: user.region,
            province: user.province,
            tel: user.tel,
        }
        techniciens.push(newUser);
        fs.writeFileSync("users.json", JSON.stringify(techniciens, null, 2));//step 3 saved data
        response.status(200).send('Created!');
    }
    else {
        response.send("This User was already exists !");
    }
});
app.put('/users/:id', (request, response) => {
    const users = readUsers();
    const id = parseInt(request.params.id);
    const updateUsers = users.map((user) => {
        const index=Number(request.body.choix)-1;
        const newList=[...user.listChoix];
        newList[index]=request.body.province;
        if (user.id === id) {
            return { ...user, nom: request.body.nom, region: request.body.region, tel: request.body.tel,province: request.body.province,choix: request.body.choix,listChoix:newList};
        }
        return user;
    });
    saveUsers(updateUsers);
    response.send("User updated");
});
app.delete('/users/:id', (request, response) => {
    const users = readUsers();
    const index = users.findIndex(u => u.id === parseInt(id));
    if (index === -1) return res.status(404).send("User not found");
    users.splice(index, 1);
    saveUsers(users);
    res.send("User deleted successfully");
});
app.listen(3001, () => {
    console.log('Good Connected to port  3001');
});