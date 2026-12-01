CREATE TABLE "recipes" (
    "id" SERIAL PRIMARY KEY,
    "title" VARCHAR(255) NOT NULL,
    "description" TEXT NULL,
    "category" VARCHAR(100) NOT NULL,
    "time_in_minutes" INTEGER NOT NULL,
    "portions" INTEGER NOT NULL,
    "difficulty" VARCHAR(255) NOT NULL
);

CREATE TABLE "ingredients" (
    "id" SERIAL PRIMARY KEY,
    "name" VARCHAR(255) NOT NULL CONSTRAINT "ingredients_name_unique" UNIQUE
);

CREATE TABLE "recipe_ingredients" (
    "recipe_id" INTEGER NOT NULL,
    "ingredient_id" INTEGER NOT NULL,
    "quantity" DECIMAL(10, 2) NULL,
    "unit" VARCHAR(50) NULL,
    "position" INTEGER NOT NULL,
    CONSTRAINT "recipe_ingredients_recipe_id_position_unique" UNIQUE ("recipe_id", "position"),
    CONSTRAINT "recipe_ingredients_recipe_id_foreign" FOREIGN KEY ("recipe_id") REFERENCES "recipes" ("id") ON DELETE CASCADE,
    CONSTRAINT "recipe_ingredients_ingredient_id_foreign" FOREIGN KEY ("ingredient_id") REFERENCES "ingredients" ("id")
);
