const { DataTypes } = require('sequelize');
const { sequelize } = require('../../../src/config/sequelize');
const PerformanceTable = require('../../../src/models/performanceTable');

describe('PerformanceTable Model', () => {
  // Test that the model is defined correctly
  test('should define the PerformanceTable model', () => {
    expect(PerformanceTable).toBeDefined();
    expect(PerformanceTable.tableName).toBe('cuadrodesempeno');
    expect(PerformanceTable.options.schema).toBe('ci');
  });

  // Test model attributes
  test('should have all required fields', () => {
    const attributes = PerformanceTable.rawAttributes;

    // Check primary key
    expect(attributes.id).toBeDefined();
    expect(attributes.id.primaryKey).toBe(true);
    expect(attributes.id.type instanceof DataTypes.UUID).toBe(true);

    // Check required fields
    expect(attributes.session).toBeDefined();
    expect(attributes.session.allowNull).toBe(false);
    expect(attributes.session.field).toBe('sesion');

    expect(attributes.level).toBeDefined();
    expect(attributes.level.allowNull).toBe(false);
    expect(attributes.level.field).toBe('nivel');

    // Check other fields
    expect(attributes.correctAnswers).toBeDefined();
    expect(attributes.correctAnswers.field).toBe('numeroAciertos');
    expect(attributes.correctAnswers.defaultValue).toBe(0);

    expect(attributes.errors).toBeDefined();
    expect(attributes.errors.field).toBe('numeroErrores');
    expect(attributes.errors.defaultValue).toBe(0);

    expect(attributes.brainsObtained).toBeDefined();
    expect(attributes.brainsObtained.field).toBe('cerebrosObtenidos');
    expect(attributes.brainsObtained.defaultValue).toBe(0);

    expect(attributes.passed).toBeDefined();
    expect(attributes.passed.field).toBe('aprobado');
    expect(attributes.passed.defaultValue).toBe(false);

    expect(attributes.reactionTime).toBeDefined();
    expect(attributes.reactionTime.field).toBe('tiempoReaccion');
    expect(attributes.reactionTime.defaultValue).toBe(0);

    expect(attributes.playedTime).toBeDefined();
    expect(attributes.playedTime.field).toBe('tiempoJugado');
    expect(attributes.playedTime.defaultValue).toBe('00:00:00');

    expect(attributes.startTime).toBeDefined();
    expect(attributes.startTime.field).toBe('horaInicio');

    expect(attributes.endTime).toBeDefined();
    expect(attributes.endTime.field).toBe('horaFin');

    expect(attributes.studentDocumentNumber).toBeDefined();
    expect(attributes.studentDocumentNumber.field).toBe('numeroDocumentoEstudiante');
  });

  // Test instance creation
  test('should create a valid instance with required fields', () => {
    const performanceData = {
      session: '123e4567-e89b-12d3-a456-426614174000',
      level: '123e4567-e89b-12d3-a456-426614174001'
    };

    const performanceTable = PerformanceTable.build(performanceData);

    expect(performanceTable).toBeDefined();
    expect(performanceTable.session).toBe(performanceData.session);
    expect(performanceTable.level).toBe(performanceData.level);
    expect(performanceTable.correctAnswers).toBe(0);
    expect(performanceTable.errors).toBe(0);
    expect(performanceTable.brainsObtained).toBe(0);
    expect(performanceTable.passed).toBe(false);
    expect(performanceTable.reactionTime).toBe(0);
    expect(performanceTable.playedTime).toBe('00:00:00');
    expect(performanceTable.studentDocumentNumber).toBe('');
  });
});
