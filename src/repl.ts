import { State} from "./state.js";

export function cleanInput(input: string): string[] {
    return input.trim().toLowerCase().split(/\s+/)
}

export async function startREPL(state: State): Promise<void> {
    state.readline.prompt()

    state.readline.on("line", async (line) => {
        const cleanedInput = cleanInput(line);

        if (!cleanedInput[0]) {
            state.readline.prompt()
            return;
        }

        const commands = state.commands;
        const command = commands[cleanedInput[0]];
        const argument = cleanedInput[1]

        if (!command) {
            console.log("Unknown command");
            state.readline.prompt();
            return;
        }

        try {
            await command.callback(state,argument);
        } catch (e) {
            console.log(e);
        } finally {
            state.readline.prompt()
        }
    })
}

