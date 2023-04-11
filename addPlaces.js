const { connectToDB } = require("./config/database");

const placesToAdd = [
  { value: "11-krypton", name: "11-Krypton" },
  { value: "11-mercury", name: "11-Mercury" },
  { value: "11-neon", name: "11-Neon" },
  { value: "11-oxygen", name: "11-Oxygen" },
  { value: "11-radon", name: "11-Radon" },
  { value: "12-gold", name: "12-Gold" },
  { value: "12-platinum", name: "12-Platinum" },
  { value: "12-silver", name: "12-Silver" },
  { value: "12-titanium", name: "12-Titanium" },
  { value: "12-tungsten", name: "12-Tungsten" },
  { value: "facultyRoom", name: "Faculty Room" },
  { value: "canteen", name: "Canteen" },
  { value: "guardHouse", name: "Guard House" }
];

async function addPlaces() {
  //const placesToAdd = [];

  const db = await connectToDB();
  const variablesCollection = db.collection("variables");
  //const sectionsVariableDoc = await variablesCollection.findOne({
  //  name: "sections",
  //});

  //for (let sectionDoc of sectionsVariableDoc.value) {
  //  delete sectionDoc.alpha2;
  //  placesToAdd.push(sectionDoc);
  //}

  const upsertResult = await variablesCollection.updateOne(
    { name: "places" },
    { $push: { value: { $each: placesToAdd } } },
    { upsert: true }
  );

  if (!upsertResult.modifiedCount && !upsertResult.upsertedCount) {
    console.log("No document upserted");
  } else {
    console.log("Places added");
  }
}

addPlaces();
