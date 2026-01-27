/**
 * 网络安全合规性
 */
export interface CybersecurityCompliance {
    code: string
    contents: string[]
}

const cybersecurityComplianceList: CybersecurityCompliance[] = [
    {
        code: 'RQ-05-01',
        contents: [
            'The organization shall define a cybersecurity policy that includes:',
            'a) acknowledgement of road vehicle cybersecurity risks; and',
            'b) the executive management\'s commitment to manage the corresponding cybersecurity risks.',
        ]
    },
    {
        code: 'RQ-05-02',
        contents: [
            'The organization shall establish and maintain rules and processes to:',
            'a) enable the implementation of the requirements of this document; and',
            'b) support the execution of the corresponding activities.',
        ]
    },
    {
        code: 'RQ-05-03',
        contents: [
            'The organization shall assign and communicate the responsibilities and corresponding organizational authority to achieve and maintain cybersecurity.'
        ]
    },
    {
        code: 'RQ-05-04',
        contents: [
            'The organization shall provide the resources to address cybersecurity.'
        ]
    },
    {
        code: 'RQ-05-05',
        contents: [
            'The organization shall identify disciplines related to, or interacting with, cybersecurity and establish and maintain communication channels between those disciplines in order to:',
            'a) determine of and how cybersecurity will be integrated into existing processes; and',
            'b) coordinate the exchange of relevant information.',
        ]
    },
    {
        code: 'RQ-05-06',
        contents: [
            'The organization shall foster and maintain a strong cybersecurity culture.'
        ]
    },
    {
        code: 'RQ-05-07',
        contents: [
            'The organization shall ensure that persons to which cybersecurity roles and responsibilities are assigned have the competences and awareness to fulfil these.'
        ]
    },
    {
        code: 'RQ-05-08',
        contents: [
            'The organization shall institute and maintain a continuous improvement process.'
        ]
    },
    {
        code: 'RQ-05-09',
        contents: [
            'The organization shall define the circumstances under which information sharing related to cybersecurity is required, permitted, or prohibited, internal or external to the organization.'
        ]
    },
    {
        code: 'RC-05-10',
        contents: [
            'The organization should align its information security management of the shared data with other parties in accordance with [RQ-05-09].'
        ]
    },
    {
        code: 'RQ-05-11',
        contents: [
            'The organization shall institute and maintain a quality management system in accordance with International Standards, or equivalent, to support cybersecurity engineering, addressing:',
            'a) change management;',
            'b) documentation management;',
            'c) configuration management; and',
            'd) requirements management.',
        ]
    },
    {
        code: 'RQ-05-12',
        contents: [
            'The configuration information required for maintaining cybersecurity of a product in the field shall remain available until the end of cybersecurity support for the product, in order to enable remedial actions.'
        ]
    },
    {
        code: 'RC-05-13',
        contents: [
            'A cybersecurity management system for the production processes should be established in order to support the activities of Clause 12.'
        ]
    },
    {
        code: 'RQ-05-14',
        contents: [
            'Tools that can influence the cybersecurity of an item or component shall be managed.'
        ]
    },
    {
        code: 'RC-05-15',
        contents: [
            'An appropriate environment to support remedial actions for cybersecurity incidents (see 13.3) should be reproducible until the end of cybersecurity support for the product.'
        ]
    },
    {
        code: 'RC-05-16',
        contents: [
            'Work products should be managed in accordance with an information security management system.'
        ]
    },
    {
        code: 'RQ-05-17',
        contents: [
            'A cybersecurity audit shall be performed independently to judge whether the organizational processes achieve the objectives of this document.'
        ]
    },
    {
        code: 'RQ-06-01',
        contents: [
            'The responsibilities regarding the project\'s cybersecurity activities shall be assigned and communicated in accordance with [RQ-05-03].'
        ]
    },
    {
        code: 'RQ-06-02',
        contents: [
            'In order to decide cybersecurity activities needed for the item or component, the item or component shall be analysed to determine:',
            'a) whether the item or component is cybersecurity relevant;',
            'b) if the item or component is cybersecurity relevant, whether the item or component is new development or a reuse; and',
            'c) whether tailoring in accordance with 6.4.3 is applied.'
        ]
    },
    {
        code: 'RQ-06-03',
        contents: [
            'The cybersecurity plan shall include the:',
            'a) objective of an activity;',
            'b) dependencies on other activities or information;',
            'c) personnel responsible for performing an activity;',
            'd) required resources for performing an activity;',
            'e) starting point or end point, and the expected duration of an activity; and',
            'f) identification of the work products to be produced.'
        ]
    },
    {
        code: 'RQ-06-04',
        contents: [
            'The responsibilities for developing and maintaining the cybersecurity plan, and for tracking the progress of the cybersecurity activities against the cybersecurity plan shall be assigned in accordance with [RQ-05-03] and [RQ-05-04].'
        ]
    },
    {
        code: 'RQ-06-05',
        contents: [
            'The cybersecurity plan shall either be:',
            'a) referenced in the project plan for the development; or',
            'b) included in the project plan, such that the cybersecurity activities are distinguishable.'
        ]
    },
    {
        code: 'RQ-06-06',
        contents: [
            'The cybersecurity plan shall specify the activities that are required for cybersecurity during the concept and product development phases in accordance with the relevant requirements of Clauses 9, 10, 11 and 15.'
        ]
    },
    {
        code: 'RQ-06-07',
        contents: [
            'The cybersecurity plan shall be updated when a change or a refinement of the activities to be performed is identified.'
        ]
    },
    {
        code: 'PM-06-08',
        contents: [
            'For threat scenarios of risk value 1 that are determined from an analysis in accordance with 15.8, conformity with 9.5, Clause 10 and Clause 11 may be omitted.'
        ]
    },
    {
        code: 'RQ-06-09',
        contents: [
            'The work products identified in the cybersecurity plan shall be updated and maintained for accuracy until and at the release for post-development.'
        ]
    },
    {
        code: 'RQ-06-10',
        contents: [
            'If cybersecurity activities are distributed, customer and supplier shall each define a cybersecurity plan regarding their respective cybersecurity activities and interfaces in accordance with Clause 7.'
        ]
    },
    {
        code: 'RQ-06-11',
        contents: [
            'The cybersecurity plan shall be subject to configuration management and documentation management, in accordance with 5.4.4.'
        ]
    },
    {
        code: 'RQ-06-12',
        contents: [
            'The work products identified in the cybersecurity plan shall be subject to configuration management, change management, requirements management, and documentation management, in accordance with 5.4.4.'
        ]
    },
    {
        code: 'PM-06-13',
        contents: [
            'A cybersecurity activity may be tailored.'
        ]
    },
    {
        code: 'RQ-06-14',
        contents: [
            'If a cybersecurity activity is tailored, then a rationale why the tailoring is adequate and sufficient to achieve the relevant objectives of this document shall be provided and reviewed.'
        ]
    },
    {
        code: 'RQ-06-15',
        contents: [
            'A reuse analysis shall be carried out if an item or component has been developed and:',
            'a) modifications are planned;',
            'b) is planned to be reused in another operational environment; or',
            'c) is planned to be reused without modification and there are relevant changes to the information concerning the item or component.'
        ]
    },
    {
        code: 'RQ-06-16',
        contents: [
            'A reuse analysis of an item or component shall:',
            'a) identify the modifications to the item or component and the modifications of its operational environment;',
            'b) analyse the cybersecurity implications of the modifications, including the effects on the validity of cybersecurity claims and previously made assumptions;',
            'c) identify the affected or missing work products; and',
            'd) specify the cybersecurity activities necessary to conform with this document in the cybersecurity plan (see 6.4.2).'
        ]
    },
    {
        code: 'RQ-06-17',
        contents: [
            'A reuse analysis of a component shall evaluate whether:',
            'a) the component is able to fulfil the allocated cybersecurity requirements from the item or component, in which it is to be integrated; and',
            'b) the existing documentation is sufficient to support the integration into an item, or into another component.'
        ]
    },
    {
        code: 'RQ-06-18',
        contents: [
            'Assumptions on the intended use and context, including the external interfaces, for a component developed out-of-context shall be documented in the corresponding work products.'
        ]
    },
    {
        code: 'RQ-06-19',
        contents: [
            'For the development of a component out-of-context, the cybersecurity requirements shall be based on the assumptions of [RQ-06-18].'
        ]
    },
    {
        code: 'RQ-06-20',
        contents: [
            'For the integration of a component developed out-of-context, the cybersecurity claims and assumptions of [RQ-06-18] shall be validated.'
        ]
    },
    {
        code: 'RQ-06-21',
        contents: [
            'When integrating an off-the-shelf component, the cybersecurity-relevant documentation shall be gathered and analysed to determine whether:',
            'a) allocated cybersecurity requirements can be fulfilled;',
            'b) the component is suitable for the specific application context of the intended use; and',
            'c) existing documentation is sufficient to support the cybersecurity activities.'
        ]
    },
    {
        code: 'RQ-06-22',
        contents: [
            'If the existing documentation is insufficient to support the integration of the off-the-shelf component, then the cybersecurity activities to conform with this document shall be identified and performed.'
        ]
    },
    {
        code: 'RQ-06-23',
        contents: [
            'A cybersecurity case shall be created to provide the argument for the cybersecurity of the item or component, supported by work products.'
        ]
    },
    {
        code: 'RQ-06-24',
        contents: [
            'A decision whether to perform a cybersecurity assessment for an item or component shall be made supported by a rationale applying a risk-based approach.'
        ]
    },
    {
        code: 'RQ-06-25',
        contents: [
            'The rationale of [RQ-06-24] shall be reviewed independently.'
        ]
    },
    {
        code: 'RQ-06-26',
        contents: [
            'The cybersecurity assessment shall judge the cybersecurity of the item or component.'
        ]
    },
    {
        code: 'RQ-06-27',
        contents: [
            'A person responsible to plan and perform independently a cybersecurity assessment shall be appointed in accordance with [RQ-06-01].'
        ]
    },
    {
        code: 'RQ-06-28',
        contents: [
            'A person who carries out a cybersecurity assessment shall have:',
            'a) access to the relevant information and tools; and',
            'b) the cooperation of the personnel performing the cybersecurity activities.'
        ]
    },
    {
        code: 'PM-06-29',
        contents: [
            'A cybersecurity assessment may be based on a judgement of whether the objectives of this document are achieved.'
        ]
    },
    {
        code: 'RQ-06-30',
        contents: [
            'The scope of a cybersecurity assessment shall include:',
            'a) the cybersecurity plan and all work products identified in the cybersecurity plan;',
            'b) the treatment of the cybersecurity risks;',
            'c) the appropriateness and effectiveness of implemented cybersecurity controls and cybersecurity activities performed for the project; and',
            'd) the rationales, if provided, that demonstrate the achievement of the objectives of this document.'
        ]
    },
    {
        code: 'RQ-06-31',
        contents: [
            'A cybersecurity assessment report shall include a recommendation for acceptance, conditional acceptance, or rejection of the cybersecurity of the item or component.'
        ]
    },
    {
        code: 'RQ-06-32',
        contents: [
            'If a recommendation for conditional acceptance in accordance with [RQ-06-31] is made, then the cybersecurity assessment report shall include the conditions for acceptance.'
        ]
    },
    {
        code: 'RQ-06-33',
        contents: [
            'The following work products shall be available prior to the release for post-development:',
            'a) the cybersecurity case [WP-06-02];',
            'b) if applicable, the cybersecurity assessment report [WP-06-03]; and',
            'c) the cybersecurity requirements for post-development [WP-10-02].'
        ]
    },
    {
        code: 'RQ-06-34',
        contents: [
            'The following conditions shall be fulfilled for the release for post-development of the item or component:',
            'a) the argument for cybersecurity provided by the cybersecurity case is convincing;',
            'b) the cybersecurity case is confirmed by the cybersecurity assessment, if applicable; and',
            'c) the cybersecurity requirements for the post-development phases are accepted.'
        ]
    },
    {
        code: 'RQ-07-01',
        contents: [
            'The capability of a candidate supplier to develop and, if applicable, perform post-development activities in accordance with this document shall be evaluated.'
        ]
    },
    {
        code: 'RC-07-02',
        contents: [
            'To support a customer\'s evaluation of supplier capability, a supplier should provide a record of cybersecurity capability.'
        ]
    },
    {
        code: 'RQ-07-03',
        contents: [
            'A request for quotation from a customer to a candidate supplier shall include:',
            'a) a formal request to conform to this document;',
            'b) the expectation that cybersecurity responsibilities will be taken on by the supplier in accordance with 7.4.3; and',
            'c) the cybersecurity goals and/or set of cybersecurity requirements relevant to the item or component for which the supplier is quoting.',
        ]
    },
    {
        code: 'RQ-07-04',
        contents: [
            'A customer and a supplier shall specify the distributed cybersecurity activities in a cybersecurity interface agreement including:',
            'a) appointment of customer\'s and supplier\'s points of contact regarding cybersecurity;',
            'b) identification of cybersecurity activities that are to be performed by customer and supplier, respectively;',
            'c) if applicable, a joint tailoring of cybersecurity activities in accordance with 6.4.3;',
            'd) the information and the work products to be shared;',
            'e) milestones regarding the distributed cybersecurity activities; and',
            'f) definition of the end of cybersecurity support for the item or component.'
        ]
    },
    {
        code: 'RC-07-05',
        contents: [
            'The cybersecurity interface agreement should be mutually agreed upon between customer and supplier prior to the start of the distributed cybersecurity activities.'
        ]
    },
    {
        code: 'RQ-07-06',
        contents: [
            'If there is an identified vulnerability to be managed in accordance with [RQ-08-07], the customer and supplier shall agree on actions and responsibility for those actions.'
        ]
    },
    {
        code: 'RQ-07-07',
        contents: [
            'If requirements are unclear, not feasible, or conflict with other cybersecurity requirements or requirements from other disciplines, then customer and supplier shall each notify the other so that appropriate decisions and actions can be taken.'
        ]
    },
    {
        code: 'RC-07-08',
        contents: [
            'Responsibilities should be specified in a responsibility assignment matrix.'
        ]
    },
    {
        code: 'RQ-08-01',
        contents: [
            'Sources shall be selected for collection of cybersecurity information.'
        ]
    },
    {
        code: 'RQ-08-02',
        contents: [
            'Triggers shall be defined and maintained for the triage of cybersecurity information.'
        ]
    },
    {
        code: 'RQ-08-03',
        contents: [
            'Cybersecurity information shall be collected and triaged to determine if the cybersecurity information becomes one or more cybersecurity events.'
        ]
    },
    {
        code: 'RQ-08-04',
        contents: [
            'A cybersecurity event shall be evaluated to identify weaknesses in an item and/or component.'
        ]
    },
    {
        code: 'RQ-08-05',
        contents: [
            'Weaknesses shall be analysed to identify vulnerabilities.'
        ]
    },
    {
        code: 'RQ-08-06',
        contents: [
            'A rationale shall be provided for a weakness that is not identified as a vulnerability.'
        ]
    },
    {
        code: 'RQ-08-07',
        contents: [
            'Vulnerabilities shall be managed such that for each vulnerability:',
            'a) the corresponding cybersecurity risks are assessed and treated in accordance with 15.9 such that no unreasonable risks remain; or',
            'b) the vulnerability is eliminated by applying an available remediation independent of a TARA.',
        ]
    },
    {
        code: 'RQ-08-08',
        contents: [
            'If a risk treatment decision in accordance with 15.9 necessitates cybersecurity incident response, then 13.3 shall be applied.'
        ]
    },
    {
        code: 'RQ-09-01',
        contents: [
            'The following information on the item shall be identified:',
            'a) item boundary;',
            'b) item functions; and',
            'c) preliminary architecture.'
        ]
    },
    {
        code: 'RQ-09-02',
        contents: [
            'Information about the operational environment of the item relevant to cybersecurity shall be described.'
        ]
    },
    {
        code: 'RQ-09-03',
        contents: [
            'An analysis based on the item definition shall be performed that involves:',
            'a) asset identification in accordance with 15.3;',
            'b) threat scenario identification in accordance with 15.4;',
            'c) impact rating in accordance with 15.5;',
            'd) attack path analysis in accordance with 15.6;',
            'e) attack feasibility rating in accordance with 15.7; and',
            'f) risk value determination in accordance with 15.8.'
        ]
    },
    {
        code: 'RQ-09-04',
        contents: [
            'Based on the results of [RQ-09-03], risk treatment options shall be determined for each threat scenario in accordance with 15.9.'
        ]
    },
    {
        code: 'RQ-09-05',
        contents: [
            'If the risk treatment decision for a threat scenario includes reducing the risk, then one or more corresponding cybersecurity goals shall be specified.'
        ]
    },
    {
        code: 'RQ-09-06',
        contents: [
            'If the risk treatment decision for a threat scenario includes:',
            'a) sharing the risk; or',
            'b) retaining the risk due to one or more assumptions used during the analysis of [RQ-09-03], then one or more corresponding cybersecurity claims shall be specified.'
        ]
    },
    {
        code: 'RQ-09-07',
        contents: [
            'A verification shall be performed to confirm:',
            'a) correctness and completeness of the result of [RQ-09-03] with respect to the item definition;',
            'b) completeness, correctness and consistency of the risk treatment decisions of [RQ-09-04] with respect to the results of [RQ-09-03];',
            'c) completeness, correctness and consistency of the cybersecurity goals of [RQ-09-05] and of the cybersecurity claims of [RQ-09-06] with respect to the risk treatment decisions of [RQ-09-04]; and',
            'd) consistency of all cybersecurity goals of [RQ-09-05] and cybersecurity claims of [RQ-09-06] of the item.'
        ]
    },
    {
        code: 'RQ-09-08',
        contents: [
            'Technical and/or operational cybersecurity controls and their interactions to achieve the cybersecurity goals shall be described, taking into account:',
            'a) dependencies between the functions of the item; and/or',
            'b) cybersecurity claims.'
        ]
    },
    {
        code: 'RQ-09-09',
        contents: [
            'Cybersecurity requirements of the item and requirements on the operational environment shall be defined for the cybersecurity goals in accordance with the description of [RQ-09-08].'
        ]
    },
    {
        code: 'RQ-09-10',
        contents: [
            'The cybersecurity requirements shall be allocated to the item, and if applicable to one or more of its components.'
        ]
    },
    {
        code: 'RQ-09-11',
        contents: [
            'The results of [RQ-09-08], [RQ-09-09] and [RQ-09-10] shall be verified to confirm:',
            'a) completeness, correctness, and consistency with respect to cybersecurity goals; and',
            'b) consistency with respect to cybersecurity claims.'
        ]
    },
    {
        code: 'RQ-10-01',
        contents: [
            'Cybersecurity specifications shall be defined based on:',
            'a) cybersecurity specifications from higher levels of architectural abstraction;',
            'b) cybersecurity controls selected for implementation, if applicable; and',
            'c) existing architectural design, if applicable.'
        ]
    },
    {
        code: 'RQ-10-02',
        contents: [
            'The defined cybersecurity requirements shall be allocated to components of the architectural design.'
        ]
    },
    {
        code: 'RQ-10-03',
        contents: [
            'Procedures to ensure cybersecurity after the development of the component shall be specified, if applicable.'
        ]
    },
    {
        code: 'RQ-10-04',
        contents: [
            'If design, modelling or programming notations or languages are used for the cybersecurity specifications or their implementation, the following shall be considered when selecting such a notation or language:',
            'a) an unambiguous and comprehensible definition in both syntax and semantics;',
            'b) support for achievement of modularity, abstraction and encapsulation;',
            'c) support for the use of structured constructs;',
            'd) support for the use of secure design and implementation techniques;',
            'e) ability to integrate already existing components; and',
            'f) resilience of the language against vulnerabilities due to its improper use.'
        ]
    },
    {
        code: 'RQ-10-05',
        contents: [
            'Criteria (see [RQ-10-04]) for suitable design, modelling or programming languages for cybersecurity that are not addressed by the language itself shall be covered by design, modelling and coding guidelines, or by the development environment.'
        ]
    },
    {
        code: 'RC-10-06',
        contents: [
            'Established and trusted design and implementation principles should be applied to avoid or minimize the introduction of weaknesses.'
        ]
    },
    {
        code: 'RQ-10-07',
        contents: [
            'The architectural design defined in [RQ-10-01] shall be analysed to identify weaknesses.'
        ]
    },
    {
        code: 'RQ-10-08',
        contents: [
            'The defined cybersecurity specifications shall be verified to ensure completeness, correctness, and consistency.'
        ]
    },
    {
        code: 'RQ-10-09',
        contents: [
            'Integration and verification activities shall verify that the implementation and integration of components conform to the cybersecurity specifications.'
        ]
    },
    {
        code: 'RQ-10-10',
        contents: [
            'The integration and verification activities of [RQ-10-09] shall be specified considering:',
            'a) the defined cybersecurity specifications;',
            'b) configuration intended for series production, if applicable;',
            'c) sufficient capability to support the functionality specified in the defined cybersecurity specifications; and',
            'd) conformity with the modelling, design and coding guidelines of [RQ-10-05], if applicable.'
        ]
    },
    {
        code: 'RQ-10-11',
        contents: [
            'If verification by testing is adopted, test coverage shall be evaluated using defined test coverage metrics to determine sufficiency of the test activities.'
        ]
    },
    {
        code: 'RC-10-12',
        contents: [
            'Testing should be performed in order to confirm that unidentified weaknesses and vulnerabilities remaining in the component are minimized.'
        ]
    },
    {
        code: 'RQ-10-13',
        contents: [
            'If testing in accordance with [RC-10-12] is not performed, then a rationale shall be provided.'
        ]
    },
    {
        code: 'RQ-11-01',
        contents: [
            'Validation activities at the vehicle level for the item considering the configurations for series production shall confirm:',
            'a) adequacy of the cybersecurity goals with respect to the threat scenarios and corresponding risk;',
            'b) achievement of the cybersecurity goals of the item;',
            'c) validity of the cybersecurity claims; and',
            'd) validity of the requirements on the operational environment, if applicable.'
        ]
    },
    {
        code: 'RQ-11-02',
        contents: [
            'A rationale for the selection of validation activities shall be provided.'
        ]
    },
    {
        code: 'RQ-12-01',
        contents: [
            'A production control plan shall be created that applies the cybersecurity requirements for post-development.'
        ]
    },
    {
        code: 'RQ-12-02',
        contents: [
            'The production control plan shall include:',
            'a) sequence of steps that apply the cybersecurity requirements for post-development;',
            'b) production tools and equipment;',
            'c) cybersecurity controls to prevent unauthorized alteration during production; and',
            'd) methods to confirm that the cybersecurity requirements for post-development are met.'
        ]
    },
    {
        code: 'RQ-12-03',
        contents: [
            'The production control plan shall be implemented.'
        ]
    },
    {
        code: 'RQ-13-01',
        contents: [
            'For each cybersecurity incident, a cybersecurity incident response plan shall be created that includes:',
            'a) remedial actions;',
            'b) a communication plan;',
            'c) assigned responsibilities for the remedial actions;',
            'd) a procedure for recording new cybersecurity information relevant to the cybersecurity incident;',
            'e) a method for determining progress;',
            'f) criteria for closure of the cybersecurity incident response; and',
            'g) actions for the closure.'
        ]
    },
    {
        code: 'RQ-13-02',
        contents: [
            'The cybersecurity incident response plan shall be implemented.'
        ]
    },
    {
        code: 'RQ-13-03',
        contents: [
            'Updates and update-related capabilities within the vehicle shall be developed in accordance with this document.'
        ]
    },
    {
        code: 'RQ-14-01',
        contents: [
            'A procedure shall be created to communicate to customers when an organization decides to end cybersecurity support for an item or component.'
        ]
    },
    {
        code: 'RQ-14-02',
        contents: [
            'The cybersecurity requirements for post-development with regard to decommissioning shall be made available.'
        ]
    },
    {
        code: 'RQ-15-01',
        contents: [
            'Damage scenarios shall be identified.'
        ]
    },
    {
        code: 'RQ-15-02',
        contents: [
            'Assets with cybersecurity properties whose compromise leads to a damage scenario shall be identified.'
        ]
    },
    {
        code: 'RQ-15-03',
        contents: [
            'Threat scenarios shall be identified and include:',
            '- targeted asset;',
            '- compromised cybersecurity property of the asset; and',
            '- cause of compromise of the cybersecurity property.'
        ]
    },
    {
        code: 'RQ-15-04',
        contents: [
            'For each threat scenario, the impact category shall be determined.'
        ]
    },
    {
        code: 'RQ-15-05',
        contents: [
            'For each threat scenario, the impact rating shall be determined for each impact category based on the severity of the damage scenario.'
        ]
    },
    {
        code: 'PM-15-07',
        contents: [
            'If a damage scenario results in an impact rating and an argument can be made that every impact of another impact category is considered less critical, then further analysis for that other impact category may be omitted.'
        ]
    },
    {
        code: 'RQ-15-08',
        contents: [
            'The threat scenarios shall be analysed to identify attack paths.'
        ]
    },
    {
        code: 'RQ-15-09',
        contents: [
            'An attack path shall be associated with the threat scenarios that can be realized by the attack path.'
        ]
    },
    {
        code: 'RQ-15-10',
        contents: [
            'For each attack path, the attack feasibility rating shall be determined as described in Table 1.'
        ]
    },
    {
        code: 'RC-15-11',
        contents: [
            'The attack feasibility rating method should be defined based on one of the following approaches:',
            'a) attack potential-based approach;',
            'b) CVSS-based approach; or',
            'c) attack vector-based approach.'
        ]
    },
    {
        code: 'RC-15-12',
        contents: [
            'If an attack potential-based approach is used, the attack feasibility rating should be determined based on core factors including:',
            'a) elapsed time;',
            'b) specialist expertise;',
            'c) knowledge of the item or component;',
            'd) window of opportunity; and',
            'e) equipment.'
        ]
    },
    {
        code: 'RC-15-13',
        contents: [
            'If a CVSS-based approach is used, the attack feasibility rating should be determined based on the exploitability metrics of the base metric group, including:',
            'a) attack vector;',
            'b) attack complexity;',
            'c) privileges required; and',
            'd) user interaction.'
        ]
    },
    {
        code: 'RC-15-14',
        contents: [
            'If an attack vector-based approach is used, the attack feasibility rating should be determined based on evaluating the predominant attack vector (cf. CVSS [24] 2.1.1) of the attack path.'
        ]
    },
    {
        code: 'RQ-15-15',
        contents: [
            'For each threat scenario the risk value shall be determined from the impact of the associated damage scenarios and the attack feasibility of the associated attack paths.'
        ]
    },
    {
        code: 'RQ-15-16',
        contents: [
            'The risk value of a threat scenario shall be a value between (and including) 1 and 5, where a value of 1 represents minimal risk.'
        ]
    },
    {
        code: 'RQ-15-17',
        contents: [
            'For each threat scenario, considering its risk values, one or more of the following risk treatment option(s) shall be determined:',
            'a) avoiding the risk;',
            'b) reducing the risk;',
            'c) sharing the risk; or',
            'd) retaining the risk.'
        ]
    }
]
