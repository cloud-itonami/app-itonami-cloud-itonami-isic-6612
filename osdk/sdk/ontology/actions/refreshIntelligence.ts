import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace refreshIntelligence {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    creditScore: {
      displayName: 'CreditScore';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sanctionsFlag: {
      displayName: 'SanctionsFlag';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    subjectName: {
      displayName: 'SubjectName';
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
   * Trigger a data refresh for a corporate intelligence record.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly creditScore: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sanctionsFlag: ActionParam.PrimitiveType<'boolean'>;

    readonly subjectName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Trigger a data refresh for a corporate intelligence record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: refreshIntelligence.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<refreshIntelligence.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Trigger a data refresh for a corporate intelligence record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} creditScore
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"boolean">} sanctionsFlag
 * @param {ActionParam.PrimitiveType<"string">} subjectName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface refreshIntelligence extends ActionDefinition<refreshIntelligence.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'refreshIntelligence';
    description: 'Trigger a data refresh for a corporate intelligence record.';
    displayName: 'Refresh Intelligence';
    modifiedEntities: {
      CorporateIntelRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: refreshIntelligence.ParamsDefinition;
    rid: 'ri.action.refresh-intelligence';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'refresh-intelligence';

    signatures: refreshIntelligence.Signatures;
  };
  apiName: 'refreshIntelligence';
  type: 'action';
  unsanitizedApiName: 'refresh-intelligence';
  osdkMetadata: typeof $osdkMetadata;
}

export const refreshIntelligence: refreshIntelligence = {
  apiName: 'refreshIntelligence',
  type: 'action',
  unsanitizedApiName: 'refresh-intelligence',
  osdkMetadata: $osdkMetadata,
};
