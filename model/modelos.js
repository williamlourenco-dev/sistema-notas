const { DataTypes, Model } = require('sequelize');
const sequelize = require('./server.js');

class Nota extends Model { } // classe herdando de 'Model'

Nota.init( // construtor com a definição dos atributos
    {
        // substituindo o atributo 'chave'
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
        titulo: { type: DataTypes.STRING, unique: true, allowNull: false },
        texto: { type: DataTypes.TEXT, allowNull: false },
        importancia: { type: DataTypes.INTEGER, allowNull: false },
        lida: { type: DataTypes.BOOLEAN, defaultValue: false },
    },
    { // condigurações adicionais do modelo
        sequelize, // para estabelecer conexão com BD
        freezeTableName: true, // nome da tabela igual ao nome da classe
        createdAt: 'criada_em', // nome do atributo 'createdAt'
        updatedAt: 'atualizada_em', // nome do atributo 'updatedAt'
    },
);

class Usuario extends Model { } // classe herdando de 'Model'

Usuario.init(
    {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
        nome: { type: DataTypes.STRING, allowNull: false },
        sobrenome: { type: DataTypes.STRING }, // opcional
        email: { type: DataTypes.STRING, allowNull: false },
    },
    {
        sequelize,
        freezeTableName: true,
        createdAt: 'criada_em',
        updatedAt: 'atualizada_em',
    },
);

class Tag extends Model { } // classe herdando de 'Model'

Tag.init(
    {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
        tag: { type: DataTypes.STRING(32), allowNull: false, unique: true },
        cor: { type: DataTypes.STRING(16) }, // opcional
    },
    {
        sequelize,
        freezeTableName: true,
        createdAt: 'criada_em',
        updatedAt: 'atualizada_em',
    },
);

// Definindo o relacionamento 1:N entre Usuario e Nota
Usuario.hasMany(Nota, {
    onDelete: 'CASCADE',
    onUpdate: 'RESTRICT',
    foreignKey: {
        name: 'usuario_id',
        allowNull: false,
    },
});
Nota.belongsTo(Usuario, {
    foreignKey: {
        name: 'usuario_id',
    },
});

// Definindo o relacionamento N:N entre Nota e Tag
Nota.belongsToMany(Tag, {
    through: 'Nota_Tag',
    foreignKey: 'nota_id',
    otherKey: 'tag_id',
    onDelete: 'CASCADE',
    onUpdate: 'RESTRICT',
});
Tag.belongsToMany(Nota, {
    through: 'Nota_Tag',
    foreignKey: 'tag_id',
    otherKey: 'nota_id',
    onDelete: 'CASCADE',
    onUpdate: 'RESTRICT',
});

sequelize.sync({ alter: true }).then(() => { // alter: true, para aplicar alterações de código no BD
    console.log('Modelos sincornizados com o banco de dados.');
}).catch((error) => {
    console.error('Erro ao sincronizar modelos com o banco de dados: ', error);
});

module.exports = { Nota, Usuario, Tag };