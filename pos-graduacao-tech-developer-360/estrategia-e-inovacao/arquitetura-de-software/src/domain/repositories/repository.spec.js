import { beforeEach, describe, expect, it } from "vitest";

import { Repository } from "./repository.js";

describe("Repository", () => {
    let sut;

    beforeEach(() => {
        sut = new Repository();
    });

    it("adds and finds an entity by id", () => {
        const entity = { id: 1, name: "Entity" };

        sut.add(1, entity);

        expect(sut.findById(1)).toBe(entity);
    });

    it("lists all added entities", () => {
        const first = { id: 1 };
        const second = { id: 2 };

        sut.add(1, first);
        sut.add(2, second);

        expect(sut.findAll()).toEqual([first, second]);
    });

    it("rejects duplicate ids", () => {
        sut.add(1, { id: 1 });

        expect(() => sut.add(1, { id: 1 })).toThrow("Entity with id 1 already exists.");
    });

    it("updates an existing entity", () => {
        const entity = { id: 1, name: "Before" };
        const updatedEntity = { id: 1, name: "After" };

        sut.add(1, entity);
        sut.update(1, updatedEntity);

        expect(sut.findById(1)).toBe(updatedEntity);
    });

    it("rejects updating a missing entity", () => {
        expect(() => sut.update(1, { id: 1 })).toThrow("Entity with id 1 does not exist.");
    });

    it("deletes an existing entity", () => {
        sut.add(1, { id: 1 });
        sut.delete(1);

        expect(sut.findById(1)).toBeUndefined();
        expect(sut.findAll()).toEqual([]);
    });

    it("rejects deleting a missing entity", () => {
        expect(() => sut.delete(1)).toThrow("Entity with id 1 does not exist.");
    });
});
