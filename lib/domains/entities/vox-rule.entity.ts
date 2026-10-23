import { RuleInfo } from '@voximplant/apiclient-nodejs/dist/Structures';

import { VoxRuleMetadataScenario } from '../types/vox-rule.type';

export class VoxRule {
  ruleName: string;
  scenarios: string[];
  rulePattern: string;

  constructor(ruleInfo: RuleInfo) {
    this.ruleName = ruleInfo.ruleName;
    this.scenarios = ruleInfo.scenarios.map(({ scenarioName }) => {
      if (scenarioName) {
        return scenarioName;
      }
    });
    this.rulePattern = ruleInfo.rulePattern;
  }
}

export class VoxRuleMetadata {
  ruleId: number;
  ruleName: string;
  scenarios: VoxRuleMetadataScenario[];
  rulePattern: string;

  constructor(ruleInfo: RuleInfo) {
    this.ruleName = ruleInfo.ruleName;
    this.ruleId = ruleInfo.ruleId;
    this.scenarios = ruleInfo.scenarios.map(({ scenarioName, scenarioId }) => {
      if (scenarioName && scenarioId) {
        return { scenarioName, scenarioId };
      }
    });
    this.rulePattern = ruleInfo.rulePattern;
  }
}
