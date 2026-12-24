/**
 * Add financial disclosure records
 *
 * Maintain customer-facing financial disclosure versions and acknowledgement records.
 *
 * Standalone extension foundation for PayFlow.
 */

export class FinancialDisclosureRecords {
    constructor({
        id,
        name,
        description = "",
        status = "active"
    }) {
        if (!id || !String(id).trim()) {
            throw new TypeError("id is required");
        }

        if (!name || !String(name).trim()) {
            throw new TypeError("name is required");
        }

        this.id = String(id).trim();
        this.name = String(name).trim();
        this.description = String(description);
        this.status = status;
        this.createdAt = new Date().toISOString();
        this.updatedAt = this.createdAt;
    }

    updateDetails({ name, description, status } = {}) {
        if (name !== undefined) {
            if (!String(name).trim()) {
                throw new TypeError("name must not be empty");
            }
            this.name = String(name).trim();
        }

        if (description !== undefined) {
            this.description = String(description);
        }

        if (status !== undefined) {
            this.status = status;
        }

        this.updatedAt = new Date().toISOString();
        return this;
    }

    toJSON() {
        return {
            id: this.id,
            name: this.name,
            description: this.description,
            status: this.status,
            createdAt: this.createdAt,
            updatedAt: this.updatedAt
        };
    }
}

export default FinancialDisclosureRecords;
