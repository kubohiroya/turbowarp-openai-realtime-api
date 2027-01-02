import { type RealtimeCompositionOptions } from './composition.js';
import { type BlockUtilityLike, type RuntimeLike, type RuntimeThread } from '@kubohiroya/turbowarp-named-functions/composition';
export declare const DEFINE_FUNCTION_OPCODE: string;
export declare const RESPONSE_DONE_OPCODE: string;
export declare const TIME_LIMIT_OPCODE: string;
/** The VM runtime, with what this extension needs to start its own hats. */
export type ExtensionRuntime = RuntimeLike & {
    startHats(opcode: string): RuntimeThread[];
};
export type RealtimeExtensionDependencies = Omit<RealtimeCompositionOptions, 'functionHatOpcode' | 'runtime'> & {
    runtime: ExtensionRuntime;
};
type Args = Record<string, unknown>;
/** Block surface over the Realtime composition. */
export declare class OpenAIRealtimeExtension implements TurboWarpExtension {
    private readonly fixedEditorRuntime;
    private fixedEditorsDispose;
    private lastErrorMessage;
    private readonly realtime;
    constructor(deps: RealtimeExtensionDependencies);
    getInfo(): Record<string, unknown>;
    configureRelay(args: Args, util?: BlockUtilityLike): void;
    pairRelay(args: Args, util?: BlockUtilityLike): Promise<void>;
    isRelayPaired(): boolean;
    setInstructions(args: Args, util?: BlockUtilityLike): void;
    setVoice(args: Args, util?: BlockUtilityLike): void;
    setOutputMode(args: Args, util?: BlockUtilityLike): void;
    setModel(args: Args, util?: BlockUtilityLike): void;
    setSessionTimeLimit(args: Args, util?: BlockUtilityLike): void;
    connect(args: Args, util?: BlockUtilityLike): Promise<void>;
    disconnect(): void;
    isConnected(): boolean;
    connectionState(): string;
    currentModel(): string;
    sessionElapsed(): number;
    whenSessionTimeLimitReached(): boolean;
    sendText(args: Args, util?: BlockUtilityLike): void;
    whenResponseDone(): boolean;
    lastResponseText(): string;
    defineFunction(args: Args, util?: BlockUtilityLike): boolean;
    functionArgument(args: Args, util?: BlockUtilityLike): string | number | boolean;
    functionArgumentsJson(_args: Args, util?: BlockUtilityLike): string;
    returnValue(args: Args, util?: BlockUtilityLike & {
        stopThisScript?: () => void;
    }): void;
    usageValue(args: Args): number | string;
    resetUsage(): void;
    lastError(): string;
    private record;
    private recordAsync;
    /** In the `try` of Named Functions the error goes there, and is not kept here. */
    private failed;
    private toScratchBlock;
}
export {};
