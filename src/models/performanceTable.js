const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/sequelize');

/**
 * PerformanceTable model definition
 *
 * Fields:
 * - id: UUID primary key
 * - session: UUID foreign key to TrainingSession
 * - correctAnswers: smallint, default 0
 * - errors: smallint, default 0
 * - brainsObtained: smallint, default 0
 * - passed: boolean, default false
 * - reactionTime: double precision, default 0
 * - playedTime: interval, default '00:00:00'
 * - startTime: timestamp, default CURRENT_TIMESTAMP
 * - endTime: timestamp, default CURRENT_TIMESTAMP
 * - level: UUID foreign key to Level
 */
const PerformanceTable = sequelize.define('PerformanceTable', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  session: {
    type: DataTypes.UUID,
    allowNull: false,
    field: 'sesion'
  },
  level: {
    type: DataTypes.UUID,
    allowNull: false,
    field: 'nivel'
  },
  correctAnswers: {
    type: DataTypes.SMALLINT,
    allowNull: false,
    defaultValue: 0,
    field: 'numeroaciertos'
  },
  errors: {
    type: DataTypes.SMALLINT,
    defaultValue: 0,
    field: 'numeroerrores'

  },
  brainsObtained: {
    type: DataTypes.SMALLINT,
    defaultValue: 0,
    field: 'cerebrosobtenidos'
  },
  passed: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
    field: 'aprobado'
  },
  reactionTime: {
    type: DataTypes.DOUBLE,
    defaultValue: 0,
    field: 'tiemporeaccion'
  },
  playedTime: {
    type: DataTypes.STRING, // Using STRING to represent interval
    defaultValue: '00:00:00',
    field: 'tiempojugado'
  },
  startTime: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
    field: 'horainicio'
  },
  endTime: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
    field: 'horafin'
  },
  studentDocumentNumber:{
    type: DataTypes.TEXT,
    defaultValue: '',
    field: 'numeroDocumentoEstudiante'
  }
}, {
  tableName: 'cuadrodesempeno', // Keep the original table name to maintain database compatibility
  schema:'ci',
  timestamps: false
});

module.exports = PerformanceTable;