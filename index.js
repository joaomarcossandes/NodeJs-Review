const express = require('express');
const app = express();
const bodyParser = require('body-parser')
const { engine } = require('express-handlebars');
const Post = require('./models/Post')

// Config
// Template Engine
app.engine('handlebars', engine({
    defaultLayout: 'main'
}));
app.set('view engine', 'handlebars');
// Body Parser
app.use(bodyParser.urlencoded({extended: false}))
app.use(bodyParser.json())



// Rotas
app.get('/form', function(req, res){
    res.render('formulario')
});

app.post('/add', function(req, res){
    res.send("Texto: " + req.body.titulo + " / " + "Conteúdo: " + req.body.conteudo)
})

app.listen(8081, function(){
    console.log("Servidor Rodando na url http://localhost:8081");
});