const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/sequelize');

/**
 * TrainingSession model definition
 *
 * Fields:
 * - id: UUID primary key * --session id
 * - student: TEXT, default ''
 * - documentId: TEXT
 */

const TrainingSession = sequelize.define('TrainingSession', {
    id: {
        type: DataTypes.UUID,
        field: 'idsesionentrenamiento',
        primaryKey: true,
    },
    student: {
        type: DataTypes.TEXT,
        field: 'estudiantenombres'
    },
    documentId:{
        type: DataTypes.TEXT,
        field: 'estudiantenumerodocumento'
    },
    idVariableAssign:{
        type: DataTypes.UUID,
        field: 'idasignacionvariable'
    }

}, {
    tableName: 'obtenercontextoinicialuv', // Keep the original table name to maintain database compatibility
    schema:'cc',
    timestamps: false
});

module.exports = TrainingSession;