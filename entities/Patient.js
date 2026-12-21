const { EntitySchema } = require("typeorm");

const Patient = new EntitySchema({
  name: "Patient",
  tableName: "patients",

  columns: {
    id: {
      primary: true,
      type: "int",
      generated: true,
    },

    name: {
      type: "varchar",
      length: 100,
      nullable: false,
    },

    age: {
      type: "int",
      nullable: false,
    },

    city: {
      type: "varchar",
      length: 100,
      nullable: true,
    },

    createdAt: {
      name: "created_at",
      type: "timestamp",
      createDate: true,
    },
  },
});

module.exports = Patient;
