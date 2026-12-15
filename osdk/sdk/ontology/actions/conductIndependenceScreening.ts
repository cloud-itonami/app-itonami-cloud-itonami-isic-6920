import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace conductIndependenceScreening {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isCleared: {
      displayName: 'IsCleared';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    safeguardsApplied: {
      displayName: 'SafeguardsApplied';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    screeningDate: {
      displayName: 'ScreeningDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    threatLevel: {
      displayName: 'ThreatLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Initiates and records the independence assessment for an engagement.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCleared?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly safeguardsApplied: ActionParam.PrimitiveType<'string'>;

    readonly screeningDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly threatLevel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates and records the independence assessment for an engagement.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: conductIndependenceScreening.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<conductIndependenceScreening.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates and records the independence assessment for an engagement.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCleared]
 * @param {ActionParam.PrimitiveType<"string">} safeguardsApplied
 * @param {ActionParam.PrimitiveType<"timestamp">} screeningDate
 * @param {ActionParam.PrimitiveType<"string">} threatLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface conductIndependenceScreening extends ActionDefinition<conductIndependenceScreening.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'conductIndependenceScreening';
    description: 'Initiates and records the independence assessment for an engagement.';
    displayName: 'Conduct Independence Screening';
    modifiedEntities: {
      IndependenceScreening: {
        created: true;
        modified: false;
      };
    };
    parameters: conductIndependenceScreening.ParamsDefinition;
    rid: 'ri.action.conduct-independence-screening';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'conduct-independence-screening';

    signatures: conductIndependenceScreening.Signatures;
  };
  apiName: 'conductIndependenceScreening';
  type: 'action';
  unsanitizedApiName: 'conduct-independence-screening';
  osdkMetadata: typeof $osdkMetadata;
}

export const conductIndependenceScreening: conductIndependenceScreening = {
  apiName: 'conductIndependenceScreening',
  type: 'action',
  unsanitizedApiName: 'conduct-independence-screening',
  osdkMetadata: $osdkMetadata,
};
