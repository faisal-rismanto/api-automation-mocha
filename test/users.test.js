const request = require("supertest");
const { expect } = require("chai");
const Ajv = require("ajv");

const getUserSchema = require("../schema/getUserSchema");
const createUserSchema = require("../schema/createUserSchema");

const ajv = new Ajv();

describe("Reqres API Automation", () => {

  it("GET Single User", async () => {

    const hasil = await fetch('https://reqres.in/api/users/2')

    expect(response.status).to.equal(200);

    const validate = ajv.compile(getUserSchema);
    const valid = validate(response.body);

    expect(valid).to.equal(true);
  });

  it("POST Create User", async () => {

    const payload = {
      name: "Faisal",
      job: "QA Engineer"
    };

    const hasilpost = await fetch('https://reqres.in/api/users', {
            method: 'POST',
            headers: {
                "Content-Type": "application/json",
                "x-api-key": "reqres_73cf8090ed9d410ab8e0ad831e50df00"
            },
            body: JSON.stringify(newPost)
        })

    expect(hasilpost.status).to.equal(201)

        // validasi json schema
        const ajv = new Ajv()
        const data = await hasilpost.json();
        const cekcek = ajv.compile(schema_createnewuser)
        const hasil_validasi = cekcek(data)

        expect(hasil_validasi).to.be.true
    });
});