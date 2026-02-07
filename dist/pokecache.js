export class Cache {
    #cache = new Map();
    #reapIntervalId = undefined;
    #interval;
    constructor(interval) {
        this.#interval = interval;
        this.#startReapLoop();
    }
    #startReapLoop() {
        this.#reapIntervalId = setInterval(() => {
            this.#reap();
        }, this.#interval);
    }
    stopReapLoop() {
        if (this.#reapIntervalId) {
            clearInterval(this.#reapIntervalId);
            this.#reapIntervalId = undefined;
        }
    }
    #reap() {
        this.#cache.forEach((entry, key) => {
            if (entry.createdAt <= Date.now() - this.#interval) {
                this.#cache.delete(key);
            }
        });
    }
    add(key, val) {
        this.#cache.set(key, {
            createdAt: Date.now(),
            val: val
        });
    }
    get(key) {
        const entry = this.#cache.get(key);
        if (!entry) {
            return undefined;
        }
        return entry.val;
    }
}
