export class FailedToGenerateAIResponseError extends Error {
    constructor(message?: string) {
        super(message ?? 'Failed to generate AI response');
        this.name = 'FailedToGenerateAIResponseError';
    }
}