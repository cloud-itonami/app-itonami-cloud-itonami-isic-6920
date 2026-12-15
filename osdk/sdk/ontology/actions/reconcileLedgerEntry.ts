import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace reconcileLedgerEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    accountCode: {
      displayName: 'AccountCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    amount: {
      displayName: 'Amount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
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
    isReconciled: {
      displayName: 'IsReconciled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    postingDate: {
      displayName: 'PostingDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Marks a ledger entry as reconciled against source documentation.
   */
  export interface Params {
    readonly accountCode: ActionParam.PrimitiveType<'string'>;

    readonly amount: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReconciled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly postingDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a ledger entry as reconciled against source documentation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: reconcileLedgerEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<reconcileLedgerEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a ledger entry as reconciled against source documentation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} accountCode
 * @param {ActionParam.PrimitiveType<"double">} amount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isReconciled]
 * @param {ActionParam.PrimitiveType<"timestamp">} postingDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface reconcileLedgerEntry extends ActionDefinition<reconcileLedgerEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reconcileLedgerEntry';
    description: 'Marks a ledger entry as reconciled against source documentation.';
    displayName: 'Reconcile Ledger Entry';
    modifiedEntities: {
      PracticeLedger: {
        created: true;
        modified: false;
      };
    };
    parameters: reconcileLedgerEntry.ParamsDefinition;
    rid: 'ri.action.reconcile-ledger-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'reconcile-ledger-entry';

    signatures: reconcileLedgerEntry.Signatures;
  };
  apiName: 'reconcileLedgerEntry';
  type: 'action';
  unsanitizedApiName: 'reconcile-ledger-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const reconcileLedgerEntry: reconcileLedgerEntry = {
  apiName: 'reconcileLedgerEntry',
  type: 'action',
  unsanitizedApiName: 'reconcile-ledger-entry',
  osdkMetadata: $osdkMetadata,
};
