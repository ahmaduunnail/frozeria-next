const dbName = process.env.MONGO_DB_NAME || "frozeria"
const appUser = process.env.MONGO_APP_USER || "frozeria_user"
const appPassword = process.env.MONGO_APP_PASSWORD || "frozeria_pass"

db = db.getSiblingDB(dbName)

const collections = db.getCollectionNames()

if (!collections.includes("categories")) {
  db.createCollection("categories")
}

if (!collections.includes("items")) {
  db.createCollection("items")
}

const existingUser = db.getUser(appUser)
const appUserConfig = {
  pwd: appPassword,
  roles: [{ role: "readWrite", db: dbName }],
}

if (existingUser) {
  db.updateUser(appUser, appUserConfig)
} else {
  db.createUser({
    user: appUser,
    ...appUserConfig,
  })
}

print(`Initialized MongoDB database "${dbName}" with app user "${appUser}".`)
