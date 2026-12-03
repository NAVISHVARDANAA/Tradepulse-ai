import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'

async function mockGuestBackend(page: Page) {
  await page.route('http://127.0.0.1:54321/**', async (route) => {
    const request = route.request()
    const path = new URL(request.url()).pathname
    if (request.method() === 'OPTIONS') {
      await route.fulfill({ status: 204 })
      return
    }
    if (path.startsWith('/functions/v1/')) {
      await route.fulfill({
        status: 401,
        contentType: 'application/json',
        body: JSON.stringify({ error: 'Authentication is required' }),
      })
      return
    }
    if (path.startsWith('/auth/v1/')) {
      await route.fulfill({
        status: 401,
        contentType: 'application/json',
        body: JSON.stringify({ message: 'Authentication is required' }),
      })
      return
    }
    if (path === '/rest/v1/global_event_intelligence_status') {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          control_key: 'global-event-intelligence', policy_version: 'global-event-policy-v1',
          country_coverage_target: 195, catalogued_country_count: 12,
          display_event_count: 1, scenario_count: 1,
          source_authenticity_required: true, multi_source_corroboration_required: true,
          causal_impact_graph_enabled: true, scenario_forecasting_enabled: true,
          personalized_alerts_enabled: true, raw_web_scraping_enabled: false,
          rumor_promotion_enabled: false, production_provider_connectivity_enabled: false,
          autonomous_trade_execution_enabled: false,
        }),
      })
      return
    }
    if (path === '/rest/v1/global_event_signal_catalog') {
      await route.fulfill({
        status: 200, contentType: 'application/json',
        body: JSON.stringify([{
          id: 1, event_key: 'synthetic-india-gold-discovery', country_code: 'IN',
          country_name: 'India', region_code: 'IN', event_type: 'resource_discovery',
          normalized_summary: 'Synthetic discovery scenario tests global gold supply and pricing.',
          source_reference: 'synthetic://india-gold-discovery', source_name: 'TradePulse synthetic event laboratory',
          source_class: 'synthetic_fixture', rights_status: 'synthetic', authenticity_tier: 'reference',
          authenticity_score: 0, corroboration_count: 0, verification_status: 'synthetic',
          severity: 'high', novelty_score: 0.92, source_published_at: '2026-09-12T08:00:00Z',
          synthetic: true, model_eligible: false,
        }]),
      })
      return
    }
    if (path === '/rest/v1/global_event_impact_graph') {
      await route.fulfill({
        status: 200, contentType: 'application/json',
        body: JSON.stringify([{
          id: 1, edge_key: 'india-gold-supply-to-price', event_id: 1,
          event_key: 'synthetic-india-gold-discovery', event_type: 'resource_discovery',
          event_summary: 'Synthetic discovery scenario', origin_country_code: 'IN', region_code: 'IN',
          sequence_number: 1, from_entity_kind: 'commodity', entity_key: 'commodity-gold',
          from_entity_name: 'Global gold supply', to_entity_kind: 'market_asset',
          target_entity_key: 'asset-XAUUSD', to_entity_name: 'Gold / US Dollar', mechanism: 'supply',
          impact_direction: 'negative', probability: 0.63, confidence_score: 0.42,
          horizon: '1y', lag_description: 'multi-year', rationale: 'Higher expected supply can pressure global gold prices while demand can offset the effect.',
          assumptions: ['commercial viability unknown'], target_symbol: 'XAUUSD',
          estimated_effect_low_pct: -3.5, estimated_effect_high_pct: 0.5,
          terminal_edge: true, human_review_required: true, synthetic: true,
        }]),
      })
      return
    }
    if (path === '/rest/v1/global_country_intelligence_coverage') {
      await route.fulfill({
        status: 200, contentType: 'application/json',
        body: JSON.stringify([{
          country_code: 'IN', country_name: 'India', region: 'Asia', coverage_status: 'catalogued',
          approved_source_count: 0, provider_coverage_enabled: false, current_event_count: 1,
          latest_event_at: '2026-09-12T08:00:00Z', evidence_state: 'synthetic_scenario_only',
        }]),
      })
      return
    }
    if (path === '/rest/v1/controlled_live_rollout_status') {
      await route.fulfill({ status:200,contentType:'application/json',body:JSON.stringify({
        policy_version:'controlled-live-rollout-v1',candidate_cohort_count:3,live_cohort_count:0,
        requirement_count:18,drill_template_count:4,observed_drill_count:0,
      }) }); return
    }
    if (path === '/rest/v1/controlled_live_rollout_cohort_catalog') {
      await route.fulfill({ status:200,contentType:'application/json',body:JSON.stringify([{
        cohort_key:'IN:XNSE:CASH:EQUITY:COHORT-01',cohort_label:'India cash-equity candidate',
        residency_country:'IN',mic_code:'XNSE',venue_name:'National Stock Exchange of India',
        settlement_currency:'INR',account_type:'cash',asset_class:'equity',allowed_order_types:['market','limit'],
        maximum_customer_count:20,activation_status:'blocked',scope_decision_count:10,
        open_scope_decision_count:10,gate_count:18,blocking_gate_count:18,
      }]) }); return
    }
    if (path === '/rest/v1/controlled_live_rollout_limit_catalog') {
      await route.fulfill({ status:200,contentType:'application/json',body:JSON.stringify([{
        cohort_key:'IN:XNSE:CASH:EQUITY:COHORT-01',settlement_currency:'INR',maximum_order_notional:2000,
        maximum_daily_notional:7500,maximum_position_concentration_pct:10,maximum_orders_per_window:6,
        velocity_window_minutes:5,maximum_open_orders:5,maximum_funding_credit:0,
      }]) }); return
    }
    if (path === '/rest/v1/controlled_live_rollout_gate_catalog') {
      await route.fulfill({ status:200,contentType:'application/json',body:JSON.stringify([{
        requirement_key:'kill_switch_rollback',title:'Kill switch and rollback',
        summary:'Observed kill-switch and rollback drills must prove a bounded stop.',
        cohort_review_count:3,blocking_review_count:3,
      }]) }); return
    }
    if (path === '/rest/v1/controlled_live_rollout_drill_catalog') {
      await route.fulfill({ status:200,contentType:'application/json',body:JSON.stringify([{
        drill_key:'rollback',title:'Cohort rollback rehearsal',
        objective:'Prove one exact cohort can be withdrawn without changing another decision.',
        success_criteria:['scope isolated','version retained'],observed_count:0,
      }]) }); return
    }
    if (path === '/rest/v1/global_evidence_operations_status') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({
        control_key: 'global-evidence-operations', policy_version: 'global-evidence-policy-v1',
        country_coverage_target: 195, minimum_independent_sources: 2,
        connected_source_count: 0, source_lane_count: 5, enabled_source_lane_count: 0,
        corroboration_policy_count: 6, rehearsal_case_count: 5,
        publication_eligible_case_count: 0, immutable_provenance_required: true,
        source_rights_review_required: true, independent_corroboration_required: true,
        conflict_review_required: true, human_publication_review_required: true,
        raw_web_scraping_enabled: false, private_source_access_enabled: false,
        unlicensed_content_storage_enabled: false, automatic_verification_enabled: false,
        rumor_promotion_enabled: false, autonomous_publication_enabled: false,
        production_ingestion_enabled: false, model_training_enabled: false,
        autonomous_trade_execution_enabled: false,
      }) }); return
    }
    if (path === '/rest/v1/global_evidence_source_lane_catalog') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([{
        id: 1, lane_key: 'official-authority-lane', display_name: 'Official authority evidence',
        source_class: 'official_authority', review_priority: 1,
        supported_claim_classes: ['macro_data', 'resource_discovery'],
        rights_status: 'review_required', authenticity_status: 'review_required',
        privacy_status: 'review_required', security_status: 'review_required',
        retention_status: 'review_required', connectivity_status: 'disconnected',
        ingestion_enabled: false, publication_enabled: false, model_training_enabled: false,
        review_note: 'Named authorities require full review before connection.',
      }]) }); return
    }
    if (path === '/rest/v1/global_evidence_corroboration_catalog') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([{
        id: 1, claim_class: 'resource_discovery', display_name: 'Resource discovery',
        minimum_independent_sources: 3, minimum_primary_sources: 1,
        maximum_source_age_hours: 720, geographic_alignment_required: true,
        temporal_alignment_required: true, conflict_resolution: 'reject_until_resolved',
        human_review_required: true, publication_enabled: false, model_training_enabled: false,
      }]) }); return
    }
    if (path === '/rest/v1/global_evidence_review_queue_catalog') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([{
        id: 1, case_key: 'rehearsal-resource-discovery', claim_class: 'resource_discovery',
        claim_class_name: 'Resource discovery', country_scope: 'IN',
        rehearsal_summary: 'Synthetic intake drill; no real discovery or country assertion is represented.',
        independent_source_count: 0, required_independent_sources: 3,
        primary_source_count: 0, required_primary_sources: 1,
        rights_status: 'evidence_missing', authenticity_status: 'evidence_missing',
        corroboration_status: 'evidence_missing', conflict_status: 'not_evaluated',
        review_status: 'blocked', synthetic: true, display_eligible: false,
        publication_eligible: false, model_eligible: false,
        observed_at: '2026-09-15T08:00:00Z', stage_count: 8, blocking_stage_count: 8,
      }]) }); return
    }
    if (path === '/rest/v1/global_evidence_review_stage_catalog') {
      const stages = ['source_rights', 'source_authenticity', 'extraction_integrity',
        'temporal_alignment', 'independent_corroboration', 'conflict_resolution',
        'editorial_approval', 'model_eligibility']
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(
        stages.map((stage, index) => ({
          id: index + 1, review_case_id: 1, case_key: 'rehearsal-resource-discovery',
          sequence_number: index + 1, stage_key: stage, stage_status: 'evidence_missing',
          requirement_note: 'Independent evidence and accountable human review are required.',
          human_review_required: true, production_effect: false,
        })),
      ) }); return
    }
    if (path === '/rest/v1/global_country_coverage_status') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({
        control_key: 'global-country-coverage', policy_version: 'global-country-coverage-v1',
        sovereign_country_target: 195, intelligence_domain_target: 8,
        reference_country_count: 195, mapped_product_country_count: 12,
        evidenced_country_count: 0, intelligence_domain_count: 8,
        coverage_cell_count: 1560, evidence_gap_count: 1560, review_gate_count: 7,
        explicit_evidence_gaps_required: true, independent_corroboration_required: true,
        temporal_freshness_required: true, human_release_review_required: true,
        live_provider_connectivity_enabled: false, generated_fact_fill_enabled: false,
        automatic_country_scoring_enabled: false, production_ingestion_enabled: false,
        model_training_enabled: false, autonomous_publication_enabled: false,
        autonomous_trade_execution_enabled: false,
      }) }); return
    }
    if (path === '/rest/v1/global_sovereign_country_catalog') {
      const domains = ['macro_economy', 'currency_monetary', 'resources_commodities', 'trade_flows',
        'logistics_supply_chain', 'markets_corporates', 'climate_weather', 'geopolitics_regulation']
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([
        { id: 1, country_code: 'IN', country_name: 'India', region_group: 'Asia', existing_country_id: 1, reference_status: 'reference_only', approved_source_count: 0, current_observation_count: 0, completeness_status: 'evidence_missing', intelligence_domain_count: 8, missing_domain_count: 8, missing_domain_keys: domains, publication_eligible: false, model_eligible: false },
        { id: 2, country_code: 'GB', country_name: 'United Kingdom', region_group: 'Europe', existing_country_id: 2, reference_status: 'reference_only', approved_source_count: 0, current_observation_count: 0, completeness_status: 'evidence_missing', intelligence_domain_count: 8, missing_domain_count: 8, missing_domain_keys: domains, publication_eligible: false, model_eligible: false },
        { id: 3, country_code: 'US', country_name: 'United States', region_group: 'Americas', existing_country_id: 3, reference_status: 'reference_only', approved_source_count: 0, current_observation_count: 0, completeness_status: 'evidence_missing', intelligence_domain_count: 8, missing_domain_count: 8, missing_domain_keys: domains, publication_eligible: false, model_eligible: false },
      ]) }); return
    }
    if (path === '/rest/v1/global_country_intelligence_domain_catalog') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([{
        id: 1, domain_key: 'resources_commodities', display_name: 'Resources and commodities',
        coverage_question: 'What licensed evidence supports resource reserves, discoveries, production, imports, exports and substitution risk?',
        minimum_independent_sources: 3, maximum_source_age_hours: 8760,
        primary_source_required: true, human_review_required: true,
        provider_connected: false, automatic_fill_enabled: false,
        country_count: 195, missing_country_count: 195,
      }]) }); return
    }
    if (path === '/rest/v1/global_country_coverage_gate_catalog') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([{
        id: 1, sequence_number: 1, gate_key: 'source_rights', display_name: 'Source rights',
        requirement_note: 'Approve the exact provider, endpoint, display, retention, derivation and model-use rights.',
        blocks_publication: true, blocks_model_use: true, automatic_approval_enabled: false,
      }]) }); return
    }
    if (path === '/rest/v1/global_dependency_transmission_status') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({
        control_key: 'global-dependency-transmission', policy_version: 'global-dependency-transmission-v1',
        sovereign_country_target: 195, dependency_domain_target: 8,
        reference_country_count: 195, dependency_domain_count: 8,
        readiness_cell_count: 1560, relationship_gap_count: 1560,
        verified_relationship_count: 0, mechanism_template_count: 6, review_gate_count: 8,
        explicit_relationship_gaps_required: true, directed_relationship_evidence_required: true,
        temporal_alignment_required: true, exposure_magnitude_required: true,
        substitute_path_review_required: true, human_release_review_required: true,
        live_provider_connectivity_enabled: false, automatic_relationship_inference_enabled: false,
        generated_dependency_fill_enabled: false, automatic_impact_scoring_enabled: false,
        production_scenario_promotion_enabled: false, model_training_enabled: false,
        autonomous_publication_enabled: false, autonomous_trade_execution_enabled: false,
      }) }); return
    }
    if (path === '/rest/v1/global_dependency_domain_catalog') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([{
        id: 1, sequence_number: 1, domain_key: 'bilateral_trade', display_name: 'Bilateral trade',
        relationship_question: 'Which directed product and service flows connect two economies, in what units, period and reporting scope?',
        transmission_mechanism: 'trade', required_evidence_classes: ['official_trade', 'classification_mapping'],
        minimum_independent_sources: 2, maximum_source_age_hours: 1488,
        directional_evidence_required: true, magnitude_evidence_required: true,
        substitution_review_required: true, provider_connected: false,
        automatic_inference_enabled: false, country_count: 195, missing_country_count: 195,
      }]) }); return
    }
    if (path === '/rest/v1/global_country_dependency_readiness_catalog') {
      const domains = ['bilateral_trade', 'commodity_supply', 'energy_flows', 'logistics_routes',
        'currency_funding', 'monetary_policy', 'corporate_supply_chain', 'climate_regulatory']
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([
        { id: 1, country_code: 'IN', country_name: 'India', region_group: 'Asia', dependency_domain_count: 8, missing_domain_count: 8, missing_domain_keys: domains, verified_relationship_count: 0, upstream_link_count: 0, downstream_link_count: 0, scenario_eligible: false, model_eligible: false, publication_eligible: false },
        { id: 2, country_code: 'GB', country_name: 'United Kingdom', region_group: 'Europe', dependency_domain_count: 8, missing_domain_count: 8, missing_domain_keys: domains, verified_relationship_count: 0, upstream_link_count: 0, downstream_link_count: 0, scenario_eligible: false, model_eligible: false, publication_eligible: false },
        { id: 3, country_code: 'US', country_name: 'United States', region_group: 'Americas', dependency_domain_count: 8, missing_domain_count: 8, missing_domain_keys: domains, verified_relationship_count: 0, upstream_link_count: 0, downstream_link_count: 0, scenario_eligible: false, model_eligible: false, publication_eligible: false },
      ]) }); return
    }
    if (path === '/rest/v1/global_transmission_mechanism_catalog') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([{
        id: 1, sequence_number: 1, template_key: 'supply_expansion', display_name: 'Supply expansion',
        origin_state: 'Verified change in available supply',
        intermediary_state: 'Reconciled production, inventory, substitution and time-to-market path',
        downstream_state: 'Conditional availability, trade-balance and price-pressure scenarios',
        explanation: 'A discovery or production change becomes analyzable only after commercial timing, quality, substitution and cross-border flow evidence are verified.',
        template_status: 'template_only', probability: null, confidence_score: null,
        estimated_effect_low_pct: null, estimated_effect_high_pct: null,
        evidence_required: true, human_review_required: true,
        automatic_scenario_generation_enabled: false, model_eligible: false,
        publication_eligible: false, production_effect: false,
      }]) }); return
    }
    if (path === '/rest/v1/global_dependency_release_gate_catalog') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([{
        id: 1, sequence_number: 1, gate_key: 'source_rights', display_name: 'Source rights',
        requirement_note: 'Approve the exact source, endpoint, field, display, retention, derivation and model-use rights.',
        blocks_scenario_use: true, blocks_model_use: true, blocks_publication: true,
        automatic_approval_enabled: false,
      }]) }); return
    }
    if (path === '/rest/v1/global_provider_certification_status') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({
        control_key: 'global-provider-certification-isolated-intake',
        policy_version: 'global-provider-certification-isolated-intake-v1',
        source_family_count: 8, unselected_provider_count: 8, certified_provider_count: 0,
        certification_gate_count: 10, isolation_profile_count: 8,
        unprovisioned_isolation_count: 8, failure_drill_count: 6, observed_drill_count: 0,
      }) }); return
    }
    if (path === '/rest/v1/global_provider_certification_catalog') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([{
        id: 1, sequence_number: 1, source_family_key: 'official_statistics',
        source_family_name: 'Official statistics', source_class: 'authoritative',
        certification_status: 'provider_unselected', rights_review_status: 'not_started',
        privacy_security_review_status: 'not_started', schema_review_status: 'not_started',
        provenance_review_status: 'not_started', resilience_review_status: 'not_started',
        accountable_owner_assigned: false, certification_approved: false,
        isolated_intake_approved: false, production_effect: false,
        gap_reason: 'No provider has been selected; contractual, security, schema, provenance and resilience reviews have not started.',
      }]) }); return
    }
    if (path === '/rest/v1/global_provider_certification_gate_catalog') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([{
        id: 1, sequence_number: 1, gate_key: 'legal_identity_ownership',
        display_name: 'Legal identity and source ownership',
        certification_requirement: 'Verify the contracting entity, publisher authority and accountable source ownership.',
        evidence_class: 'legal', blocks_endpoint_test: true,
        blocks_candidate_intake: true, blocks_release: true, automatic_approval_enabled: false,
      }]) }); return
    }
    if (path === '/rest/v1/global_isolated_intake_catalog') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([{
        id: 1, sequence_number: 1, source_family_key: 'official_statistics',
        environment_status: 'not_provisioned', network_egress_enabled: false,
        credential_access_enabled: false, payload_storage_enabled: false,
        candidate_write_enabled: false, maximum_candidate_rows: 0,
        destructive_test_data_only: true, quarantine_release_enabled: false,
        downstream_read_enabled: false, publication_eligible: false,
        model_eligible: false, production_effect: false,
      }]) }); return
    }
    if (path === '/rest/v1/global_provider_failure_drill_catalog') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([{
        id: 1, sequence_number: 1, drill_key: 'credential_exposure',
        display_name: 'Credential exposure',
        drill_requirement: 'Rehearse immediate secret revocation, access-log review and evidence-preserving recovery.',
        expected_safe_state: 'No credential remains usable and no candidate observation is admitted.',
        observed_drill_count: 0, automatic_pass_enabled: false,
        manual_evidence_required: true, blocks_certification: true,
      }]) }); return
    }
    if (path === '/rest/v1/global_provider_contract_test_status') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({
        control_key: 'global-provider-contract-test-lab',
        policy_version: 'global-provider-contract-test-lab-v1',
        contract_suite_count: 8, specification_only_suite_count: 8,
        executed_test_count: 0, passed_test_count: 0, assertion_count: 10,
        synthetic_fixture_count: 24, fixture_execution_count: 0,
      }) }); return
    }
    if (path === '/rest/v1/global_provider_contract_suite_catalog') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([{
        id: 1, sequence_number: 1, source_family_key: 'official_statistics',
        source_family_name: 'Official statistics', source_class: 'authoritative',
        suite_status: 'specification_only', schema_contract_version: 'provider-neutral-v1',
        executed_test_count: 0, passed_test_count: 0, conformance_approved: false,
        candidate_write_enabled: false, release_enabled: false, production_effect: false,
      }]) }); return
    }
    if (path === '/rest/v1/global_provider_contract_assertion_catalog') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([{
        id: 1, sequence_number: 1, assertion_key: 'source_identity',
        display_name: 'Source identity',
        assertion_requirement: 'Require a stable source-family identity without naming or connecting an external provider.',
        failure_disposition: 'reject', blocks_external_execution: true,
        blocks_candidate_write: true, blocks_release: true, automatic_pass_enabled: false,
      }]) }); return
    }
    if (path === '/rest/v1/global_provider_synthetic_fixture_catalog') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([{
        id: 1, sequence_number: 1, source_family_key: 'official_statistics',
        suite_sequence_number: 1, fixture_key: 'official_statistics-valid_minimal',
        fixture_class: 'valid_minimal',
        specification: 'Specify the smallest provider-neutral shape satisfying canonical identity, version, field, unit, time and lineage requirements.',
        expected_disposition: 'accept_to_ephemeral_test', provider_neutral: true,
        contains_external_data: false, contains_real_world_observation: false,
        execution_count: 0, candidate_write_enabled: false,
        release_enabled: false, production_effect: false,
      }]) }); return
    }
    if (path === '/rest/v1/global_provider_candidate_review_status') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({
        control_key: 'global-provider-candidate-evidence-review',
        policy_version: 'global-provider-candidate-evidence-review-v1',
        review_packet_count: 8, unopened_review_packet_count: 8,
        selected_candidate_count: 0, evidence_requirement_count: 12,
        review_matrix_count: 96, missing_evidence_count: 96,
        approved_evidence_count: 0,
      }) }); return
    }
    if (path === '/rest/v1/global_provider_candidate_review_catalog') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([{
        id: 1, sequence_number: 1, source_family_key: 'official_statistics',
        source_family_name: 'Official statistics', source_class: 'authoritative',
        contract_suite_sequence_number: 1, review_status: 'not_opened',
        conformance_state: 'blocked', submitted_requirement_count: 0,
        approved_requirement_count: 0, executed_fixture_count: 0,
        passed_fixture_count: 0, accountable_activation_approved: false,
        candidate_write_enabled: false, release_enabled: false, production_effect: false,
      }]) }); return
    }
    if (path === '/rest/v1/global_provider_candidate_evidence_catalog') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([{
        id: 1, sequence_number: 1, requirement_key: 'legal_identity_owner',
        review_domain: 'legal', display_name: 'Legal identity and owner',
        evidence_requirement: 'Require the named contracting entity, accountable internal owner and review authority before a provider candidate can be opened.',
        blocks_endpoint_execution: true, blocks_candidate_write: true,
        blocks_release: true, automatic_pass_enabled: false,
      }]) }); return
    }
    if (path === '/rest/v1/global_provider_candidate_review_matrix_catalog') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([{
        id: 1, source_family_key: 'official_statistics',
        requirement_key: 'legal_identity_owner', requirement_sequence_number: 1,
        evidence_status: 'not_submitted', human_approved: false,
        endpoint_execution_effect: false, candidate_write_effect: false,
        release_effect: false, production_effect: false,
      }]) }); return
    }
    if (path === '/rest/v1/global_provider_review_governance_status') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({
        control_key: 'global-provider-review-governance',
        policy_version: 'global-provider-review-governance-v1',
        source_family_count: 8, role_template_count: 8, unassigned_role_count: 8,
        lifecycle_stage_count: 7, responsibility_count: 64,
        unassigned_responsibility_count: 64, authorized_responsibility_count: 0,
      }) }); return
    }
    if (path === '/rest/v1/global_provider_review_role_catalog') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([{
        id: 1, sequence_number: 1, role_key: 'candidate_accountable_owner',
        review_domain: 'governance', display_name: 'Candidate accountable owner',
        responsibility: 'Own the bounded review purpose, scope, decision record and escalation path without selecting or activating a provider.',
        assignment_status: 'unassigned', blocks_packet_opening: true,
        blocks_endpoint_access: true, blocks_release: true, human_authorized: false,
      }]) }); return
    }
    if (path === '/rest/v1/global_provider_evidence_lifecycle_catalog') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([{
        id: 1, sequence_number: 1, stage_key: 'not_received', display_name: 'Not received',
        stage_definition: 'No evidence has been received, referenced or stored; the review remains closed and every downstream action is blocked.',
        real_evidence_present: false, automatic_transition_enabled: false,
        human_action_required: true, production_effect: false,
      }]) }); return
    }
    if (path === '/rest/v1/global_provider_review_responsibility_catalog') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([{
        id: 1, source_family_key: 'official_statistics', source_family_name: 'Official statistics',
        role_key: 'candidate_accountable_owner', role_sequence_number: 1,
        role_name: 'Candidate accountable owner', review_domain: 'governance',
        responsibility_status: 'unassigned', human_authorized: false,
        packet_open_effect: false, endpoint_access_effect: false,
        candidate_write_effect: false, release_effect: false, production_effect: false,
      }]) }); return
    }
    if (path === '/rest/v1/global_provider_review_decision_status') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({
        control_key: 'global-provider-review-decision-controls',
        policy_version: 'global-provider-review-decision-controls-v1',
        source_family_count: 8, decision_gate_count: 8, decision_state_count: 7,
        readiness_cell_count: 64, unmet_readiness_cell_count: 64,
        authorized_readiness_cell_count: 0,
      }) }); return
    }
    if (path === '/rest/v1/global_provider_review_decision_state_catalog') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([{
        id: 1, sequence_number: 1, state_key: 'not_assessed',
        display_name: 'Not assessed',
        state_definition: 'No authorized review decision exists; every provider, endpoint, write, release and downstream use remains blocked.',
        real_decision_present: false, automatic_transition_enabled: false,
        human_decision_required: true, endpoint_access_effect: false,
        release_effect: false, production_effect: false,
      }]) }); return
    }
    if (path === '/rest/v1/global_provider_review_decision_gate_catalog') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([{
        id: 1, sequence_number: 1, gate_key: 'accountable_scope',
        review_domain: 'governance', display_name: 'Accountable scope',
        gate_definition: 'Confirm a bounded purpose, source family, permitted use, escalation owner and decision scope before any review can advance.',
        gate_status: 'unmet', evidence_present: false,
        reviewer_assigned: false, human_authorized: false,
      }]) }); return
    }
    if (path === '/rest/v1/global_provider_review_decision_readiness_catalog') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([{
        id: 1, source_family_key: 'official_statistics', source_family_name: 'Official statistics',
        gate_key: 'accountable_scope', gate_sequence_number: 1,
        gate_name: 'Accountable scope', review_domain: 'governance',
        readiness_status: 'unmet', human_authorized: false,
        packet_open_effect: false, endpoint_access_effect: false,
        candidate_write_effect: false, release_effect: false, production_effect: false,
      }]) }); return
    }
    if (path === '/rest/v1/global_provider_decision_recovery_status') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({
        control_key: 'global-provider-decision-recovery-controls',
        policy_version: 'global-provider-decision-recovery-controls-v1',
        source_family_count: 8, recovery_trigger_count: 8, recovery_state_count: 7,
        recovery_cell_count: 64, blocked_recovery_cell_count: 64,
        authorized_recovery_cell_count: 0,
      }) }); return
    }
    if (path === '/rest/v1/global_provider_decision_recovery_state_catalog') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([{
        id: 1, sequence_number: 1, state_key: 'monitoring_inactive',
        display_name: 'Monitoring inactive',
        state_definition: 'No real provider decision or recovery event exists; all exception, freeze, rollback and revocation actions remain unavailable.',
        real_recovery_event_present: false, automatic_transition_enabled: false,
        human_recovery_review_required: true, freeze_effect: false,
        rollback_effect: false, revocation_effect: false, production_effect: false,
      }]) }); return
    }
    if (path === '/rest/v1/global_provider_decision_recovery_trigger_catalog') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([{
        id: 1, sequence_number: 1, trigger_key: 'authority_or_scope_change',
        recovery_domain: 'governance', display_name: 'Authority or scope change',
        trigger_definition: 'Detect future loss of accountable authority, purpose limitation, approved scope or separation of duties and fail closed.',
        trigger_status: 'unobserved', real_event_present: false,
        investigator_assigned: false, human_authorized: false,
      }]) }); return
    }
    if (path === '/rest/v1/global_provider_decision_recovery_catalog') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([{
        id: 1, source_family_key: 'official_statistics', source_family_name: 'Official statistics',
        trigger_key: 'authority_or_scope_change', trigger_sequence_number: 1,
        trigger_name: 'Authority or scope change', recovery_domain: 'governance',
        recovery_status: 'blocked', human_authorized: false,
        automated_freeze_effect: false, rollback_effect: false, revocation_effect: false,
        endpoint_access_effect: false, candidate_write_effect: false,
        release_effect: false, production_effect: false,
      }]) }); return
    }
    if (path === '/rest/v1/global_provider_activation_status') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({
        control_key: 'global-provider-activation-readiness-controls',
        policy_version: 'global-provider-activation-readiness-controls-v1',
        source_family_count: 8, activation_gate_count: 8, activation_state_count: 7,
        readiness_cell_count: 64, blocked_readiness_cell_count: 64,
        authorized_readiness_cell_count: 0,
      }) }); return
    }
    if (path === '/rest/v1/global_provider_activation_state_catalog') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([{
        id: 1, sequence_number: 1, state_key: 'activation_not_requested',
        display_name: 'Activation not requested',
        state_definition: 'No real provider candidate or activation request exists; all connectivity, credential, write and release capabilities remain unavailable.',
        real_activation_present: false, automatic_transition_enabled: false,
        human_activation_authorization_required: true, endpoint_access_effect: false,
        credential_access_effect: false, activation_effect: false, production_effect: false,
      }]) }); return
    }
    if (path === '/rest/v1/global_provider_activation_gate_catalog') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([{
        id: 1, sequence_number: 1, gate_key: 'decision_and_recovery_ready',
        activation_domain: 'governance', display_name: 'Decision and recovery readiness',
        gate_definition: 'Require a current bounded decision, verified recovery controls, unexpired authority and no unresolved exception before activation review.',
        gate_status: 'unmet', real_evidence_present: false,
        reviewer_assigned: false, human_authorized: false,
      }]) }); return
    }
    if (path === '/rest/v1/global_provider_activation_readiness_catalog') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([{
        id: 1, source_family_key: 'official_statistics', source_family_name: 'Official statistics',
        gate_key: 'decision_and_recovery_ready', gate_sequence_number: 1,
        gate_name: 'Decision and recovery readiness', activation_domain: 'governance',
        readiness_status: 'blocked', human_authorized: false,
        endpoint_access_effect: false, credential_access_effect: false,
        activation_effect: false, candidate_write_effect: false,
        release_effect: false, production_effect: false,
      }]) }); return
    }
    if (path === '/rest/v1/global_provider_activation_rehearsal_status') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({
        control_key: 'global-provider-activation-rehearsal-controls',
        policy_version: 'global-provider-activation-rehearsal-controls-v1',
        source_family_count: 8, rehearsal_gate_count: 8, rehearsal_state_count: 7,
        rehearsal_cell_count: 64, blocked_rehearsal_cell_count: 64,
        authorized_rehearsal_cell_count: 0,
      }) }); return
    }
    if (path === '/rest/v1/global_provider_activation_rehearsal_state_catalog') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([{
        id: 1, sequence_number: 1, state_key: 'rehearsal_not_requested',
        display_name: 'Rehearsal not requested',
        state_definition: 'No real provider or rehearsal request exists; external egress, credentials, payload execution, writes and activation remain unavailable.',
        real_rehearsal_present: false, automatic_transition_enabled: false,
        human_rehearsal_authorization_required: true, egress_access_effect: false,
        credential_access_effect: false, activation_effect: false, production_effect: false,
      }]) }); return
    }
    if (path === '/rest/v1/global_provider_activation_rehearsal_gate_catalog') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([{
        id: 1, sequence_number: 1, gate_key: 'activation_readiness_current',
        rehearsal_domain: 'governance', display_name: 'Activation readiness current',
        gate_definition: 'Require the Phase 8S decision, recovery, rights and activation-readiness evidence to remain current, bounded, unexpired and exception-free.',
        gate_status: 'unmet', real_evidence_present: false,
        reviewer_assigned: false, human_authorized: false,
      }]) }); return
    }
    if (path === '/rest/v1/global_provider_activation_rehearsal_catalog') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([{
        id: 1, source_family_key: 'official_statistics', source_family_name: 'Official statistics',
        gate_key: 'activation_readiness_current', gate_sequence_number: 1,
        gate_name: 'Activation readiness current', rehearsal_domain: 'governance',
        rehearsal_status: 'blocked', human_authorized: false,
        egress_access_effect: false, credential_access_effect: false,
        fixture_execution_effect: false, abort_execution_effect: false,
        restoration_execution_effect: false, activation_effect: false,
        candidate_write_effect: false, release_effect: false, production_effect: false,
      }]) }); return
    }
    if (path === '/rest/v1/external_audience_launch_status') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({
        control_key: 'external-audience-launch-controls',
        policy_version: 'external-audience-launch-controls-v1',
        audience_surface_count: 8, launch_gate_count: 8, launch_state_count: 7,
        readiness_cell_count: 64, blocked_readiness_cell_count: 64,
        authorized_readiness_cell_count: 0,
      }) }); return
    }
    if (path === '/rest/v1/external_audience_launch_state_catalog') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([{
        id: 1, sequence_number: 1, state_key: 'launch_not_requested',
        display_name: 'Launch not requested',
        state_definition: 'No external-audience launch request or approved cohort exists; public signup, production access and every financial action remain unavailable.',
        real_audience_present: false, automatic_transition_enabled: false,
        human_launch_authorization_required: true, public_access_effect: false,
        customer_data_effect: false, financial_execution_effect: false, production_effect: false,
      }]) }); return
    }
    if (path === '/rest/v1/external_audience_launch_surface_catalog') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([{
        id: 1, sequence_number: 1, surface_key: 'public_market_dashboard',
        display_name: 'Public market dashboard',
        surface_definition: 'Market summaries and freshness labels must be safe, licensed or synthetic, accessible and explicit about unavailable or delayed information.',
        audience_access_status: 'unavailable', real_audience_present: false,
        customer_data_enabled: false, financial_execution_enabled: false, production_effect: false,
      }]) }); return
    }
    if (path === '/rest/v1/external_audience_launch_gate_catalog') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([{
        id: 1, sequence_number: 1, gate_key: 'production_domain_tls_and_routing_verified',
        launch_domain: 'hosting', display_name: 'Domain, TLS and routing verified',
        gate_definition: 'Require an approved production domain, HTTPS, SPA routing, security headers, caching, asset integrity and tested hosting rollback.',
        gate_status: 'unmet', real_evidence_present: false,
        reviewer_assigned: false, human_authorized: false,
      }]) }); return
    }
    if (path === '/rest/v1/external_audience_launch_readiness_catalog') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([{
        id: 1, surface_key: 'public_market_dashboard', surface_sequence_number: 1,
        surface_name: 'Public market dashboard',
        gate_key: 'production_domain_tls_and_routing_verified', gate_sequence_number: 1,
        gate_name: 'Domain, TLS and routing verified', launch_domain: 'hosting',
        readiness_status: 'blocked', human_authorized: false, public_access_effect: false,
        account_provisioning_effect: false, customer_data_effect: false,
        live_provider_effect: false, publication_effect: false,
        financial_execution_effect: false, release_effect: false, production_effect: false,
      }]) }); return
    }
    if (path === '/rest/v1/licensed_live_data_integration_status') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({
        control_key: 'licensed-live-data-integration-controls',
        policy_version: 'licensed-live-data-integration-controls-v1',
        feed_class_count: 8, integration_gate_count: 8, integration_state_count: 7,
        readiness_cell_count: 64, blocked_readiness_cell_count: 64,
        authorized_readiness_cell_count: 0,
      }) }); return
    }
    if (path === '/rest/v1/licensed_live_data_state_catalog') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([{
        id: 1, sequence_number: 1, state_key: 'integration_not_requested',
        display_name: 'Integration not requested',
        state_definition: 'No licensed live-data integration request or provider selection exists; credentials, payloads, display and every production effect remain unavailable.',
        provider_present: false, real_evidence_present: false,
        automatic_transition_enabled: false, human_integration_authorization_required: true,
        credential_access_effect: false, payload_intake_effect: false,
        live_display_effect: false, production_effect: false,
      }]) }); return
    }
    if (path === '/rest/v1/licensed_live_data_feed_catalog') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([{
        id: 1, sequence_number: 1, feed_key: 'instrument_reference_master',
        display_name: 'Instrument reference master',
        feed_definition: 'Canonical instrument, listing, identifier, currency and lifecycle records require licensed source rights and deterministic identity reconciliation.',
        availability_status: 'unavailable', provider_selected: false,
        rights_evidence_present: false, credential_present: false,
        real_payload_present: false, live_display_enabled: false, production_effect: false,
      }]) }); return
    }
    if (path === '/rest/v1/licensed_live_data_gate_catalog') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([{
        id: 1, sequence_number: 1, gate_key: 'executed_license_and_permitted_use_verified',
        integration_domain: 'legal', display_name: 'License and permitted use verified',
        gate_definition: 'Require executed terms for the exact product, venue, field, display, derivation, redistribution, retention, audit, model-use and termination rights.',
        gate_status: 'unmet', real_evidence_present: false,
        reviewer_assigned: false, human_authorized: false,
      }]) }); return
    }
    if (path === '/rest/v1/licensed_live_data_readiness_catalog') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([{
        id: 1, feed_key: 'instrument_reference_master', feed_sequence_number: 1,
        feed_name: 'Instrument reference master',
        gate_key: 'executed_license_and_permitted_use_verified', gate_sequence_number: 1,
        gate_name: 'License and permitted use verified', integration_domain: 'legal',
        readiness_status: 'blocked', human_authorized: false,
        credential_access_effect: false, provider_egress_effect: false,
        payload_intake_effect: false, live_display_effect: false, audience_effect: false,
        publication_effect: false, financial_execution_effect: false,
        release_effect: false, production_effect: false,
      }]) }); return
    }
    if (path === '/rest/v1/licensed_provider_commercial_readiness_status') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({
        control_key: 'licensed-provider-commercial-readiness-controls',
        policy_version: 'licensed-provider-commercial-readiness-controls-v1',
        commercial_domain_count: 8, commercial_gate_count: 8, commercial_state_count: 7,
        readiness_cell_count: 64, blocked_readiness_cell_count: 64,
        authorized_readiness_cell_count: 0,
      }) }); return
    }
    if (path === '/rest/v1/licensed_provider_commercial_state_catalog') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([{
        id: 1, sequence_number: 1, state_key: 'commercial_review_not_requested',
        display_name: 'Commercial review not requested',
        state_definition: 'No provider shortlist, quote, commercial review, signature request or purchase commitment exists; every downstream capability remains unavailable.',
        provider_present: false, real_evidence_present: false,
        automatic_transition_enabled: false, human_commercial_authorization_required: true,
        provider_selection_effect: false, commercial_commitment_effect: false,
        contract_signature_effect: false, credential_access_effect: false,
        payload_intake_effect: false, live_display_effect: false, production_effect: false,
      }]) }); return
    }
    if (path === '/rest/v1/licensed_provider_commercial_domain_catalog') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([{
        id: 1, sequence_number: 1, domain_key: 'corporate_ownership_and_financial_stability',
        display_name: 'Corporate ownership and financial stability',
        domain_definition: 'Verify the contracting entity, beneficial ownership, sanctions position, audited financial resilience, insurance and authority to provide the proposed service.',
        availability_status: 'unavailable', provider_shortlisted: false,
        real_evidence_present: false, quote_present: false, contract_present: false,
        commercial_commitment_enabled: false, production_effect: false,
      }]) }); return
    }
    if (path === '/rest/v1/licensed_provider_commercial_gate_catalog') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([{
        id: 1, sequence_number: 1,
        gate_key: 'corporate_identity_ownership_sanctions_and_stability_verified',
        review_domain: 'corporate', display_name: 'Corporate diligence verified',
        gate_definition: 'Require verified contracting identity, beneficial ownership, sanctions checks, financial stability, insurance and accountable signature authority.',
        gate_status: 'unmet', real_evidence_present: false,
        reviewer_assigned: false, human_authorized: false,
      }]) }); return
    }
    if (path === '/rest/v1/licensed_provider_commercial_readiness_catalog') {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([{
        id: 1, domain_key: 'corporate_ownership_and_financial_stability',
        domain_sequence_number: 1, domain_name: 'Corporate ownership and financial stability',
        gate_key: 'corporate_identity_ownership_sanctions_and_stability_verified',
        gate_sequence_number: 1, gate_name: 'Corporate diligence verified',
        review_domain: 'corporate', readiness_status: 'blocked', human_authorized: false,
        provider_selection_effect: false, commercial_commitment_effect: false,
        contract_signature_effect: false, credential_access_effect: false,
        provider_egress_effect: false, payload_intake_effect: false,
        live_display_effect: false, audience_effect: false, publication_effect: false,
        financial_execution_effect: false, release_effect: false, production_effect: false,
      }]) }); return
    }
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      headers: { 'content-range': '0-0/0' },
      body: '[]',
    })
  })
}

test.beforeEach(async ({ page }) => {
  await mockGuestBackend(page)
  await page.goto('/')
  const welcome = page.getByRole('dialog', { name: 'Learn before you invest' })
  if (await welcome.isVisible()) {
    await welcome.getByRole('button', { name: 'Explore on my own' }).click()
  }
  await expect(
    page.getByRole('heading', { level: 1, name: 'A clear, safe TradePulse live demo' }),
  ).toBeVisible()
})

test('Phase 9G live evidence pulse exposes stale, missing and source-labelled observations', async ({ page }) => {
  await page.getByRole('button', { name: /Start guided demo/i }).click()
  await expect(page).toHaveURL(/#live-evidence-pulse$/)
  await expect(page.getByRole('heading', { name: 'Know whether the evidence is current enough before interpreting the market.' })).toBeVisible()
  await expect(page.getByText('The real-time problem')).toBeVisible()
  await expect(page.getByText('Curated demo evidence is active')).toBeVisible()
  await expect(page.getByText('Time-sensitive conclusion blocked')).toBeVisible()
  await page.getByLabel('Maximum age').selectOption('1440')
  await page.getByRole('button', { name: 'Recalculate age' }).click()
  await expect(page.getByRole('status')).toContainText('No provider refresh was requested')
  await expect(page.getByText('TradePulse curated demo').first()).toBeVisible()
  await expect(page.getByRole('button', { name: 'Download local report' })).toBeEnabled()
  await expect(page.locator('input[type="email"], input[type="tel"]')).toHaveCount(0)
  await expect(page.getByRole('button', { name: /send|invite|sign up|approve|activate|trade|buy|sell|pay|transfer|deposit/i })).toHaveCount(0)
})

test('Phase 9F market impact brief turns an event into a sourced, non-causal decision frame', async ({ page }) => {
  await page.getByRole('button', { name: /Start guided demo/i }).click()
  await page.getByRole('link', { name: 'Open impact brief' }).click()
  await expect(page).toHaveURL(/#market-impact-brief$/)
  await expect(page.getByRole('heading', { name: 'Turn a market-moving event into a five-minute impact brief.' })).toBeVisible()
  await expect(page.getByText('The real-time problem')).toBeVisible()
  await expect(page.getByText('Observation ≠ causation').first()).toBeVisible()

  await page.getByLabel('Event type').selectOption('export-restriction')
  await page.getByLabel('Decision lens').selectOption('investor')
  await page.getByLabel('Event headline or working claim').fill('A critical-input export restriction takes effect next week')
  await page.getByLabel('Primary source checked').check()
  await page.getByLabel('Market timestamp checked').check()

  await expect(page.getByRole('heading', { name: 'A critical-input export restriction takes effect next week' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'What would confirm it?' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'What would change my mind?' })).toBeVisible()
  await expect(page.getByText('TradePulse curated demo').first()).toBeVisible()
  await expect(page.getByText('User-marked checklist · 2/4 checked · not independently verified by TradePulse')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Download local brief' })).toBeEnabled()
  await expect(page.locator('input[type="email"], input[type="tel"]')).toHaveCount(0)
  await expect(page.getByRole('button', { name: /send|invite|sign up|approve|activate|trade|buy|sell|pay|transfer|deposit/i })).toHaveCount(0)
})

test('guided demo captures a privacy-safe local audience debrief', async ({ page }) => {
  await page.getByRole('button', { name: /Start guided demo/i }).click()
  await expect(page.locator('.demo-mode-progress')).toHaveText('1/6 guided stops')
  for (const [route, progress] of [['#market-impact-brief', '2/6 guided stops'], ['#markets', '3/6 guided stops'], ['#analytics-studio', '4/6 guided stops'], ['#stock-research', '5/6 guided stops'], ['#forecasts', '6/6 guided stops']] as const) {
    await page.goto(`/${route}`)
    await expect(page.locator('.demo-mode-progress')).toHaveText(progress)
  }
  await page.goto('/#demo-feedback')

  await expect(page.getByRole('heading', { name: 'Turn a live demo into evidence.' })).toBeVisible()
  await expect(page.getByLabel('6 of 6 demo stops completed')).toBeVisible()
  await page.getByLabel('Audience perspective').selectOption('analyst')
  await page.getByRole('group', { name: 'Clarity rating' }).getByLabel('5').check()
  await page.getByRole('group', { name: 'Trust rating' }).getByLabel('4').check()
  await page.getByRole('group', { name: 'Value rating' }).getByLabel('5').check()
  await page.getByLabel('Most useful part').selectOption({ label: 'Evidence lineage' })
  await page.getByLabel('Expected next action').selectOption({ label: 'Join a controlled pilot' })
  await page.getByRole('button', { name: 'Save local debrief' }).click()

  await expect(page.getByRole('status')).toContainText('Nothing was submitted')
  await expect(page.locator('input[type="email"], input[type="tel"]')).toHaveCount(0)
  const evidence = await page.evaluate(() => sessionStorage.getItem('tradepulse-demo-journey-v1'))
  expect(evidence).toContain('"audienceRole":"analyst"')
})

test('audience insight synthesis accepts only local privacy-safe debrief evidence', async ({ page }) => {
  await page.goto('/#audience-insights')
  const validFile = {
    name: 'privacy-safe-debrief.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify({
      schemaVersion: 1,
      phase: '9B',
      containsRequestedIdentityFields: false,
      transmittedToTradePulse: false,
      journey: { completedStops: 4, totalStops: 4, visitedRoutes: ['#markets', '#analytics-studio', '#stock-research', '#forecasts'] },
      feedback: {
        audienceRole: 'operator', clarityScore: 4, trustScore: 4, valueScore: 4,
        mostUseful: 'Forecast reliability', confusionArea: 'Data freshness labels',
        expectedNextAction: 'Review more research', weeklyUse: 'maybe', facilitatorObservation: '',
      },
      feedbackSavedAt: '2026-10-16T12:00:00.000Z',
      exportedAt: '2026-10-16T12:01:00.000Z',
    })),
  }
  await page.getByLabel('Import Phase 9B JSON').setInputFiles(validFile)
  await expect(page.getByLabel('1 audience sessions loaded')).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Collect more evidence' })).toBeVisible()
  await expect(page.getByText('Files were not uploaded or retained')).toBeVisible()

  await page.getByLabel('Import Phase 9B JSON').setInputFiles({
    name: 'unsafe-debrief.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify({ ...JSON.parse(validFile.buffer.toString()), email: 'person@example.com' })),
  })
  await expect(page.getByRole('alert')).toContainText('identity or contact field')
  await expect(page.getByLabel('1 audience sessions loaded')).toBeVisible()
  await expect(page.locator('input[type="email"], input[type="tel"]')).toHaveCount(0)
})

test('audience pilot decision brief reconciles aggregate evidence without activating outreach', async ({ page }) => {
  await page.goto('/#audience-pilot-decision')
  const validAggregate = {
    schemaVersion: 1,
    phase: '9C',
    dataClassification: 'aggregate local audience research evidence',
    containsIdentityFields: false,
    containsContactFields: false,
    containsRawText: false,
    sourceFilesRetained: false,
    transmittedToTradePulse: false,
    sessionCount: 5,
    scores: {
      averageClarity: 4.4,
      averageTrust: 4.2,
      averageValue: 4.4,
      fullJourneyPercent: 100,
      weeklyInterestPercent: 80,
      notRelevantPercent: 0,
    },
    distributions: {
      audienceRoles: { analyst: 3, investor: 2 },
      mostUseful: { 'Evidence lineage': 3, 'Forecast reliability': 2 },
      confusionAreas: { 'Nothing was unclear': 4, 'Data freshness labels': 1 },
      expectedNextActions: { 'Join a controlled pilot': 4, 'Review more research': 1 },
      weeklyUse: { yes: 4, maybe: 1 },
    },
    researchDecision: {
      state: 'pilot-review',
      label: 'Evidence supports pilot review',
      reason: 'The research thresholds are met.',
      authorizesAudienceActivation: false,
      gates: [
        { label: 'Research sample', value: '5 sessions', target: 'At least 5', met: true },
        { label: 'Journey completion', value: '100%', target: 'At least 80%', met: true },
        { label: 'Clarity', value: '4.4/5', target: 'At least 4.0', met: true },
        { label: 'Trust', value: '4.2/5', target: 'At least 4.0', met: true },
        { label: 'Perceived value', value: '4.4/5', target: 'At least 4.0', met: true },
        { label: 'Weekly interest', value: '80%', target: 'At least 70%', met: true },
      ],
    },
    generatedAt: '2026-10-17T08:00:00.000Z',
  }

  await page.getByLabel('Import Phase 9C aggregate').setInputFiles({
    name: 'audience-insights.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify(validAggregate)),
  })
  await expect(page.getByRole('heading', { name: 'Ready for accountable pilot review' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Experiment backlog' })).toBeVisible()
  await expect(page.getByText('Maximum 30 participants')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Download draft brief' })).toBeEnabled()

  await page.getByLabel('Import Phase 9C aggregate').setInputFiles({
    name: 'unsafe-audience-insights.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify({ ...validAggregate, email: 'participant@example.com' })),
  })
  await expect(page.getByRole('alert')).toContainText('identity, contact field or email-like value')
  await expect(page.locator('input[type="email"], input[type="tel"]')).toHaveCount(0)
})

test('Phase 9E audience pilot launch kit prepares research and marketing without sending outreach', async ({ page }) => {
  await page.goto('/#audience-pilot-launch-kit')
  const validDecision = {
    schemaVersion: 1,
    phase: '9D',
    status: 'draft-human-review-only',
    dataClassification: 'aggregate local audience decision brief',
    sourceEvidence: {
      phase: '9C',
      sessionCount: 5,
      scores: { averageClarity: 4.4, averageTrust: 4.2, averageValue: 4.4, fullJourneyPercent: 100, weeklyInterestPercent: 80, notRelevantPercent: 0 },
      researchDecision: { state: 'pilot-review', label: 'Evidence supports pilot review', reason: 'The research thresholds are met.' },
      topSignals: { audiencePerspective: 'analyst', mostUseful: 'Evidence lineage', biggestConfusion: 'Data freshness labels', expectedNextAction: 'Join a controlled pilot' },
    },
    recommendation: { state: 'pilot-review', label: 'Ready for accountable pilot review', reason: 'All research thresholds are met, but external owners must still approve outreach.' },
    experimentBacklog: [
      { priority: 1, title: 'Run an accountable pilot review', outcome: 'Product, privacy and support owners review the evidence.' },
      { priority: 2, title: 'Prepare the first research wave', outcome: 'Use curated demo data with no signup or execution.' },
    ],
    boundedPilotEnvelope: { maximumParticipants: 30, maximumDurationWeeks: 4, freeOfCharge: true, permittedData: ['reference', 'delayed', 'curated-demo'], liveRealtimeDataRequired: false },
    externalHumanReviewRequired: ['accountable product owner', 'participant consent and privacy review', 'support and incident owner', 'privacy-safe measurement approval', 'cost ceiling approval', 'rollback owner', 'documented go or no-go decision'],
    containsIdentityFields: false,
    containsContactFields: false,
    containsRawText: false,
    transmittedToTradePulse: false,
    authorizesInvitations: false,
    authorizesSignup: false,
    authorizesLiveData: false,
    authorizesFinancialExecution: false,
    generatedAt: '2026-10-18T08:00:00.000Z',
  }

  await page.getByLabel('Import Phase 9D decision').setInputFiles({
    name: 'pilot-decision.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify(validDecision)),
  })
  await expect(page.getByRole('heading', { name: 'Prepare for accountable human review' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Five balanced audience cohorts' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Eleven neutral research questions' })).toBeVisible()
  await expect(page.getByText('Do not claim accuracy, guaranteed returns, live data or autonomous trading.')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Download launch kit' })).toBeEnabled()

  await page.getByLabel('Import Phase 9D decision').setInputFiles({
    name: 'unsafe-pilot-decision.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify({ ...validDecision, email: 'participant@example.com' })),
  })
  await expect(page.getByRole('alert')).toContainText('identity, contact field or email-like value')
  await expect(page.locator('input[type="email"], input[type="tel"]')).toHaveCount(0)
})

test('core landmarks pass automated WCAG A and AA checks', async ({ page }, testInfo) => {
  if (testInfo.project.name === 'mobile-chromium') {
    const toggle = page.getByRole('button', { name: 'Open product navigation' })
    await expect(toggle).toBeVisible()
    await expect(toggle).toHaveAttribute('aria-controls', 'mobile-product-navigation')
    await expect(page.locator('#mobile-product-navigation')).toBeAttached()
  } else {
    await expect(page.getByRole('navigation', { name: 'Product navigation' })).toBeVisible()
  }
  await expect(page.getByRole('main')).toHaveAttribute('id', 'main-content')

  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze()

  expect(results.violations).toEqual([])
})

test('first-run guide traps focus and restores it when closed', async ({ page }) => {
  await page.evaluate(() => localStorage.removeItem('tradepulse-product-tour-v3'))
  await page.goto('/#dashboard', { waitUntil: 'domcontentloaded' })
  await page.reload()

  const dialog = page.getByRole('dialog', { name: 'Learn before you invest' })
  await expect(dialog).toBeVisible()
  await expect(dialog).toBeFocused()

  const results = await new AxeBuilder({ page })
    .include('.tour-welcome')
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze()
  expect(results.violations).toEqual([])

  await page.keyboard.press('Shift+Tab')
  await expect(page.getByRole('button', { name: 'Explore on my own' })).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(page.getByRole('button', { name: 'Guide' })).toBeFocused()
})

test('desktop grouped navigation is keyboard operable', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop-chromium', 'Desktop-only navigation contract')

  const navigation = page.getByRole('navigation', { name: 'Product navigation' })
  const summary = navigation.getByText('Research', { exact: true })
  const research = summary.locator('..')
  await summary.press('Enter')
  await expect(research).toHaveJSProperty('open', true)
  await expect(navigation.getByRole('link', { name: 'Global access' })).toBeVisible()

  await page.keyboard.press('Escape')
  await expect(research).toHaveJSProperty('open', false)
})

test('mobile menu keeps every destination reachable without horizontal overflow', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile-chromium', 'Mobile-only navigation contract')

  const toggle = page.getByRole('button', { name: 'Open product navigation' })
  await toggle.click()
  const navigation = page.getByRole('navigation', { name: 'Mobile product navigation' })
  await expect(navigation).toBeVisible()
  await expect(navigation.getByRole('link')).toHaveCount(60)

  await navigation.getByRole('link', { name: 'System status' }).click()
  await expect(page).toHaveURL(/#system-status$/)
  await expect(navigation).toBeHidden()
  await expect(page.getByRole('heading', { level: 1, name: 'Production reliability' })).toBeVisible()
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  )
  expect(overflow).toBeLessThanOrEqual(1)
})

test('guest brokerage, paper and payment execution boundaries stay closed', async ({ page }) => {
  await page.goto('/#beta-operations')
  await expect(page.getByRole('heading', { level: 1, name: 'Beta launch center' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Approved beta access required' })).toBeVisible()
  await expect(page.getByText(/never approves or creates users/)).toBeVisible()

  await page.goto('/#approved-pilot')
  await expect(page.getByRole('heading', { level: 1, name: 'Private pilot workspace' })).toBeVisible()
  await expect(page.getByText(/cannot approve, enroll or create a tester/)).toBeVisible()
  await expect(page.getByText('No execution or money movement')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Accept and begin pilot' })).toHaveCount(0)

  await page.goto('/#paper-investing')
  await expect(page.getByText('Sign in to create a private paper portfolio')).toBeVisible()
  await expect(page.getByText(/Approved beta testers receive/)).toBeVisible()

  await page.goto('/#international-paper')
  await expect(page.getByRole('heading', { level: 1, name: 'International paper trading lab' })).toBeVisible()
  await expect(page.getByText('No broker or real-money path exists')).toBeVisible()
  await expect(page.getByText('Private simulation account required')).toBeVisible()
  await expect(page.getByRole('button', { name: /convert|simulate|reconcile|create simulation/i })).toHaveCount(0)

  await page.goto('/#options-paper')
  await expect(page.getByRole('heading', { level: 1, name: 'Defined-risk options paper lab' })).toBeVisible()
  await expect(page.getByText('Options permission is never granted here')).toBeVisible()
  await expect(page.getByText('Private options simulation account required')).toBeVisible()
  await expect(page.getByRole('button', { name: /save defined-risk|record lifecycle|reconcile options|create education/i })).toHaveCount(0)

  await page.goto('/#brokerage-custody')
  await expect(page.getByRole('heading', { level: 1, name: 'Brokerage and custody control plane' })).toBeVisible()
  await expect(page.getByText('Production credentials cannot activate a market')).toBeVisible()
  await expect(page.getByText(/A payment quote cannot become brokerage cash/)).toBeVisible()
  await expect(page.getByText('Your onboarding and preview rehearsals are private')).toBeVisible()
  await expect(page.getByRole('button', { name: /create review|record evidence|generate blocked|rehearse reconciliation|activate|route|fund|execute/i })).toHaveCount(0)

  await page.goto('/#agentic-ai')
  await expect(page.getByRole('heading', { level: 1, name: 'TradePulse Agent workspace' })).toBeVisible()
  await expect(page.getByRole('heading', { level: 2, name: 'TradePulse Agent' })).toBeVisible()
  await expect(page.getByText('Account required')).toBeVisible()
  await expect(page.getByText(/conversations, report designs and preferences are private/)).toBeVisible()
  await expect(page.getByRole('button', { name: /run grounded agents|save preferences|save reusable report/i })).toHaveCount(0)

  await page.goto('/#global-events')
  await expect(page.getByRole('heading', { level: 1, name: 'Global event impact engine' })).toBeVisible()
  await expect(page.getByRole('heading', { level: 2, name: 'Event impact command center' })).toBeVisible()
  await expect(page.getByText(/current event set is synthetic and cannot train a model/i)).toBeVisible()
  await expect(page.getByText('Rumor promotion off')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Save private in-app alert' })).toHaveCount(0)
  await expect(page.getByRole('link', { name: 'Sign in to account' })).toBeVisible()

  await page.goto('/#evidence-operations')
  await expect(page.getByRole('heading', { level: 1, name: 'Evidence operations' })).toBeVisible()
  await expect(page.getByRole('heading', { level: 2, name: 'Global evidence control room' })).toBeVisible()
  await expect(page.getByText('No external source is connected in Phase 8H')).toBeVisible()
  await expect(page.getByText(/workflow fixture, not a real-world claim/i)).toBeVisible()
  await expect(page.getByRole('button', { name: /publish|verify|ingest|train|execute|trade/i })).toHaveCount(0)

  await page.goto('/#country-coverage')
  await expect(page.getByRole('heading', { level: 1, name: 'Global country coverage fabric' })).toBeVisible()
  await expect(page.getByRole('heading', { level: 2, name: 'Global country coverage fabric' })).toBeVisible()
  await expect(page.getByText('No country fact is generated or inferred in Phase 8I')).toBeVisible()
  await expect(page.getByText('1,560', { exact: true })).toBeVisible()
  await expect(page.getByText(/reference checklist, not real-world coverage/i)).toBeVisible()
  await expect(page.getByRole('button', { name: /publish|generate|infer|score|train|execute|trade/i })).toHaveCount(0)

  await page.goto('/#dependency-intelligence')
  await expect(page.getByRole('heading', { level: 1, name: 'Global dependency and transmission fabric' })).toBeVisible()
  await expect(page.getByRole('heading', { level: 2, name: 'Global dependency and transmission fabric' })).toBeVisible()
  await expect(page.getByText('No dependency relationship is inferred in Phase 8J')).toBeVisible()
  await expect(page.getByText('1,560', { exact: true })).toBeVisible()
  await expect(page.getByText('Evidence-empty templates, not market predictions')).toBeVisible()
  await expect(page.getByRole('button', { name: /publish|infer|score|train|execute|trade/i })).toHaveCount(0)

  await page.goto('/#observation-intake')
  await expect(page.getByRole('heading', { level: 1, name: 'Observation intake and quarantine' })).toBeVisible()
  await expect(page.getByRole('heading', { level: 2, name: 'Global observation provenance and quarantine fabric' })).toBeVisible()
  await expect(page.getByText('No provider or observation is connected in Phase 8K')).toBeVisible()
  await expect(page.getByText('Nine canonical normalization contracts')).toBeVisible()
  await expect(page.getByRole('button', { name: /ingest|normalize|release|publish|train|execute|trade/i })).toHaveCount(0)

  await page.goto('/#provider-certification')
  await expect(page.getByRole('heading', { level: 1, name: 'Provider certification and isolation' })).toBeVisible()
  await expect(page.getByRole('heading', { level: 2, name: 'Provider certification and isolated intake readiness' })).toBeVisible()
  await expect(page.getByText('No provider is selected or connected in Phase 8L')).toBeVisible()
  await expect(page.getByText('Ten gates before an endpoint test')).toBeVisible()
  await expect(page.getByRole('button', { name: /connect|test endpoint|provision|ingest|release|publish|train|execute|trade/i })).toHaveCount(0)

  await page.goto('/#provider-contract-tests')
  await expect(page.getByRole('heading', { level: 1, name: 'Provider contract test laboratory' })).toBeVisible()
  await expect(page.getByRole('heading', { level: 2, name: 'Provider-neutral contract test readiness' })).toBeVisible()
  await expect(page.getByText('No provider payload is tested in Phase 8M')).toBeVisible()
  await expect(page.getByText('Ten fail-closed conformance assertions')).toBeVisible()
  await expect(page.getByText(/Synthetic fixtures are specifications, not observations/)).toBeVisible()
  await expect(page.getByRole('button', { name: /connect|run test|ingest|release|publish|train|execute|trade/i })).toHaveCount(0)

  await page.goto('/#provider-candidate-review')
  await expect(page.getByRole('heading', { level: 1, name: 'Provider candidate evidence review' })).toBeVisible()
  await expect(page.getByRole('heading', { level: 2, name: 'Provider candidate evidence review' })).toBeVisible()
  await expect(page.getByText('No provider candidate is selected in Phase 8N')).toBeVisible()
  await expect(page.getByText('Twelve evidence gates before conformance testing')).toBeVisible()
  await expect(page.getByText(/Phase 8N is an evidence checklist, not a provider onboarding or activation/)).toBeVisible()
  await expect(page.getByRole('button', { name: /open review|submit|approve|connect|run test|ingest|release|publish|train|execute|trade/i })).toHaveCount(0)

  await page.goto('/#provider-review-governance')
  await expect(page.getByRole('heading', { level: 1, name: 'Provider review authority and evidence custody' })).toBeVisible()
  await expect(page.getByRole('heading', { level: 2, name: 'Provider review authority and evidence custody' })).toBeVisible()
  await expect(page.getByText('No reviewer or evidence custodian is assigned in Phase 8P')).toBeVisible()
  await expect(page.getByText('Seven-stage sealed-evidence lifecycle')).toBeVisible()
  await expect(page.getByText(/Phase 8P is governance scaffolding, not provider onboarding/)).toBeVisible()
  await expect(page.getByRole('button', { name: /assign|receive|open review|submit|approve|connect|run test|ingest|release|publish|train|execute|trade/i })).toHaveCount(0)

  await page.goto('/#provider-review-decisions')
  await expect(page.getByRole('heading', { level: 1, name: 'Provider review decisions and audit controls' })).toBeVisible()
  await expect(page.getByRole('heading', { level: 2, name: 'Provider review decisions and audit controls' })).toBeVisible()
  await expect(page.getByText('No provider review decision exists in Phase 8Q')).toBeVisible()
  await expect(page.getByText('Seven human-only decision states')).toBeVisible()
  await expect(page.getByText(/Phase 8Q is decision scaffolding, not provider approval/)).toBeVisible()
  await expect(page.getByRole('button', { name: /record|sign|authorize|approve|connect|run test|release|publish|train|execute|trade/i })).toHaveCount(0)

  await page.goto('/#provider-decision-recovery')
  await expect(page.getByRole('heading', { level: 1, name: 'Provider decision recovery and revocation controls' })).toBeVisible()
  await expect(page.getByRole('heading', { level: 2, name: 'Provider decision recovery and revocation controls' })).toBeVisible()
  await expect(page.getByText('No recovery event exists in Phase 8R')).toBeVisible()
  await expect(page.getByText('Seven manual recovery states')).toBeVisible()
  await expect(page.getByText(/Phase 8R is recovery scaffolding, not incident handling or provider activation/)).toBeVisible()
  await expect(page.getByRole('button', { name: /record|challenge|freeze|rollback|revoke|approve|connect|release|publish|train|execute|trade/i })).toHaveCount(0)

  await page.goto('/#provider-activation-readiness')
  await expect(page.getByRole('heading', { level: 1, name: 'Provider activation authorization and change controls' })).toBeVisible()
  await expect(page.getByRole('heading', { level: 2, name: 'Provider activation authorization and change controls' })).toBeVisible()
  await expect(page.getByText('No provider activation exists in Phase 8S')).toBeVisible()
  await expect(page.getByText('Seven manual change-control states')).toBeVisible()
  await expect(page.getByText(/Phase 8S is activation-readiness scaffolding, not provider onboarding or production change execution/)).toBeVisible()
  await expect(page.getByRole('button', { name: /request|authorize|schedule|connect|activate|write|release|publish|train|execute|trade/i })).toHaveCount(0)

  await page.goto('/#provider-activation-rehearsal')
  await expect(page.getByRole('heading', { level: 1, name: 'Provider activation rehearsal and rollback verification' })).toBeVisible()
  await expect(page.getByRole('heading', { level: 2, name: 'Provider activation rehearsal and rollback verification' })).toBeVisible()
  await expect(page.getByText('No provider rehearsal exists in Phase 8T')).toBeVisible()
  await expect(page.getByText('Seven manual rehearsal states')).toBeVisible()
  await expect(page.getByText(/Phase 8T is rehearsal-readiness scaffolding, not provider testing or activation/)).toBeVisible()
  await expect(page.getByRole('button', { name: /request|schedule|connect|bind|run|rehearse|abort|restore|activate|write|release|publish|train|execute|trade/i })).toHaveCount(0)

  await page.goto('/#audience-launch-readiness')
  await expect(page.getByRole('heading', { level: 1, name: 'External audience launch readiness' })).toBeVisible()
  await expect(page.getByRole('heading', { level: 2, name: 'External audience launch readiness' })).toBeVisible()
  await expect(page.getByText('No external audience is activated in Phase 8U')).toBeVisible()
  await expect(page.getByText('Seven manual launch states')).toBeVisible()
  await expect(page.getByText(/Phase 8U is production launch-readiness scaffolding, not public launch authorization/)).toBeVisible()
  await expect(page.getByRole('button', { name: /launch|activate|approve|provision|signup|connect|publish|train|trade|pay|move|settle/i })).toHaveCount(0)

  await page.goto('/#licensed-live-data')
  await expect(page.getByRole('heading', { level: 1, name: 'Licensed live-data integration' })).toBeVisible()
  await expect(page.getByRole('heading', { level: 2, name: 'Licensed live-data integration' })).toBeVisible()
  await expect(page.getByText('No licensed live-data provider is connected in Phase 8V')).toBeVisible()
  await expect(page.getByText('Seven manual integration states')).toBeVisible()
  await expect(page.getByText(/Phase 8V is licensed live-data integration scaffolding, not a provider connection or real-user beta/)).toBeVisible()
  await expect(page.getByRole('button', { name: /connect|credential|intake|display|publish|activate|approve|trade|pay|move|settle/i })).toHaveCount(0)

  await page.goto('/#provider-commercial-readiness')
  await expect(page.getByRole('heading', { level: 1, name: 'Licensed-provider commercial readiness' })).toBeVisible()
  await expect(page.getByRole('heading', { level: 2, name: 'Licensed-provider commercial readiness' })).toBeVisible()
  await expect(page.getByText('No provider is shortlisted or contracted in Phase 8W')).toBeVisible()
  await expect(page.getByText('Seven manual commercial states')).toBeVisible()
  await expect(page.getByText(/Phase 8W is commercial-review scaffolding, not vendor selection, contract execution, procurement approval or provider activation/)).toBeVisible()
  await expect(page.getByRole('button', { name: /shortlist|quote|accept|sign|purchase|contract|connect|activate|deploy|pay|trade/i })).toHaveCount(0)

  await page.goto('/#audience-pilot-plan')
  await expect(page.getByRole('heading', { level: 1, name: 'Controlled-audience pilot operating model' })).toBeVisible()
  await expect(page.getByRole('heading', { level: 2, name: 'Controlled-audience pilot operating model' })).toBeVisible()
  await expect(page.getByText('No participant invitations or public signup are enabled in Phase 8X')).toBeVisible()
  await expect(page.getByText('Five learning cohorts')).toBeVisible()
  await expect(page.getByText('Eight operating workstreams')).toBeVisible()
  await expect(page.getByText(/Phase 8X separates a controlled research\/paper pilot from the real-time-data path/)).toBeVisible()
  await expect(page.getByRole('button', { name: /invite|provision|signup|pay|connect|display|route|trade|move|settle|authorize/i })).toHaveCount(0)

  await page.goto('/#pilot-activation')
  await expect(page.getByRole('heading', { level: 1, name: 'Controlled pilot activation cockpit' })).toBeVisible()
  await expect(page.getByRole('heading', { level: 2, name: 'Controlled pilot activation cockpit' })).toBeVisible()
  await expect(page.getByText('No participant invitation or pilot access is authorized in Phase 8Y')).toBeVisible()
  await expect(page.getByText('Real-time market data is not active')).toBeVisible()
  await expect(page.getByRole('heading', { level: 3, name: 'Eight activation gates' })).toBeVisible()
  await expect(page.getByRole('heading', { level: 3, name: 'Three progressive pilot waves' })).toBeVisible()
  await expect(page.getByRole('heading', { level: 3, name: 'Eight immediate stop conditions' })).toBeVisible()
  await expect(page.getByRole('button', { name: /invite|provision|signup|connect|activate|display|route|trade|pay|move|settle|authorize/i })).toHaveCount(0)

  await page.goto('/#realtime-data-activation')
  await expect(page.getByRole('heading', { level: 1, name: 'Real-time data activation' })).toBeVisible()
  await expect(page.getByRole('heading', { level: 2, name: 'Real-time data activation cockpit' })).toBeVisible()
  await expect(page.getByText('The real-time adapter is implemented; customer display is not active')).toBeVisible()
  await expect(page.getByRole('heading', { level: 3, name: 'Six activation controls' })).toBeVisible()
  await expect(page.getByText('No direct browser feed')).toBeVisible()
  await expect(page.getByRole('button', { name: /connect|credential|stream|canary|activate|display|deploy|approve|trade|pay|move|settle/i })).toHaveCount(0)

  await page.goto('/#live-rollout')
  await expect(page.getByRole('heading', { level: 1, name: 'Controlled live rollout' })).toBeVisible()
  await expect(page.getByRole('heading', { level: 2, name: 'Live rollout control plane' })).toBeVisible()
  await expect(page.getByText('No live order endpoint exists in Phase 8G')).toBeVisible()
  await expect(page.getByText(/Approval for one row never propagates/)).toBeVisible()
  await expect(page.getByText('Exit gate remains closed')).toBeVisible()
  await expect(page.getByRole('button', { name: /activate|submit|route|fund|execute|approve/i })).toHaveCount(0)

  await page.goto('/#account-security')
  await expect(page.getByText(/Controlled-beta access is limited to approved email addresses/)).toBeVisible()

  await page.goto('/#brokerage-readiness')
  await expect(
    page.getByText('Sign in through Paper Investing to view disclosures and create a non-executable preview.'),
  ).toBeVisible()

  await page.goto('/#regulated-preflight')
  await expect(page.getByRole('heading', { level: 1, name: 'Preflight evidence review' })).toBeVisible()
  await expect(page.getByText('Your preflight evidence is private.')).toBeVisible()
  await expect(page.getByText(/Every saved review is database-constrained to blocked/)).toBeVisible()
  await expect(page.getByRole('button', { name: /submit order|place order|execute/i })).toHaveCount(0)

  await page.goto('/#sandbox-orders')
  await expect(page.getByRole('heading', { level: 1, name: 'Sandbox order lifecycle' })).toBeVisible()
  await expect(page.getByText('Your sandbox receipts are private.')).toBeVisible()
  await expect(page.getByText(/browser has no order endpoint/)).toBeVisible()
  await expect(page.getByRole('button', { name: /submit|cancel|replace|place|execute/i })).toHaveCount(0)

  await page.goto('/#live-readiness')
  await expect(page.getByRole('heading', { level: 1, name: 'Live trading readiness' })).toBeVisible()
  await expect(page.getByText('Even complete evidence cannot activate trading.')).toBeVisible()
  await expect(page.getByText(/No live order endpoint exists in this phase/)).toBeVisible()
  await expect(page.getByRole('button', { name: /activate|submit|route|fund|execute/i })).toHaveCount(0)

  await page.goto('/#payments')
  await expect(page.getByRole('heading', { level: 1, name: 'Money movement readiness' })).toBeVisible()
  await expect(page.getByText('Production money movement is blocked—even when every approval is current.')).toBeVisible()
  await expect(page.getByRole('button', { name: /select|accept|transfer|pay|execute|submit|clear|approve/i })).toHaveCount(0)
})

test('global venue intelligence preserves listing identity and fails closed by residency', async ({ page }) => {
  const base = {
    venue_availability: 'reference_only',
    calendar_status: 'review_required',
    holiday_calendar_status: 'review_required',
    settlement_convention: 'source_review_required',
    primary_listing: true,
    listing_status: 'reference_only',
    identifier_status: 'review_required',
    provider_mapping_status: 'review_required',
    corporate_action_status: 'review_required',
    fractional_reference_status: 'review_required',
    residency_country: 'IN',
    customer_type: 'individual',
    investor_type: 'retail',
    disclosure_status: 'not_assessed',
    legal_review_status: 'review_required',
    reference_display_status: 'reference_only',
    price_display_status: 'unavailable',
    corporate_action_display_status: 'unavailable',
    reference_license_status: 'review_required',
    reference_as_of: '2026-09-08',
    policy_version: 'global-venue-instrument-intelligence-v1',
    live_market_data_connectivity_enabled: false,
    customer_entitlement_assignment_enabled: false,
    automatic_jurisdiction_approval_enabled: false,
    order_preview_enabled: false,
    order_routing_enabled: false,
    broker_connectivity_enabled: false,
    customer_funding_enabled: false,
    custody_enabled: false,
    settlement_enabled: false,
  }
  const records = [
    {
      ...base,
      venue_id: 1,
      mic_code: 'XNSE',
      venue_name: 'National Stock Exchange of India',
      venue_country_code: 'IN',
      timezone: 'Asia/Kolkata',
      primary_currency: 'INR',
      listing_id: 1,
      listing_key: 'XNSE:RELIANCE',
      canonical_instrument_key: 'IN:RELIANCE',
      display_symbol: 'RELIANCE',
      instrument_name: 'Reliance Industries equity reference',
      instrument_type: 'equity',
      quote_currency: 'INR',
      access_status: 'research_only',
      reason_code: 'DOMESTIC_REFERENCE_ONLY_NOT_ELIGIBILITY',
    },
    {
      ...base,
      venue_id: 2,
      mic_code: 'XNAS',
      venue_name: 'The Nasdaq Stock Market',
      venue_country_code: 'US',
      timezone: 'America/New_York',
      primary_currency: 'USD',
      listing_id: 2,
      listing_key: 'XNAS:QQQ',
      canonical_instrument_key: 'US:QQQ',
      display_symbol: 'QQQ',
      instrument_name: 'Nasdaq-100 ETF reference',
      instrument_type: 'etf',
      quote_currency: 'USD',
      access_status: 'review_required',
      reason_code: 'CROSS_BORDER_LEGAL_REVIEW_REQUIRED',
    },
  ]
  await page.route('http://127.0.0.1:54321/rest/v1/global_venue_instrument_reference**', (route) => route.fulfill({
    status: 200,
    contentType: 'application/json',
    headers: { 'content-range': '0-1/2' },
    body: JSON.stringify(records),
  }))

  await page.goto('/#global-access')
  await expect(page.getByRole('heading', { level: 1, name: 'Venue and instrument access map' })).toBeVisible()
  await expect(page.getByRole('heading', { level: 2, name: 'Venue and instrument intelligence' })).toBeVisible()
  await expect(page.getByText('Global execution remains unavailable')).toBeVisible()
  await expect(page.getByRole('heading', { level: 3, name: 'National Stock Exchange of India' })).toBeVisible()
  await expect(page.getByText(/^XNSE:RELIANCE ·/)).toBeVisible()
  await expect(page.getByText('Research only', { exact: true })).toBeVisible()
  await expect(page.getByText(/Reason: Cross border legal review required/)).toBeVisible()
  await page.getByLabel('Instrument class').selectOption('etf')
  await expect(page.getByText(/^XNAS:QQQ ·/)).toBeVisible()
  await expect(page.getByText(/^XNSE:RELIANCE ·/)).toHaveCount(0)
  await expect(page.getByRole('button', { name: /preview|route|trade|buy|sell|fund|execute|submit/i })).toHaveCount(0)
})

test('international paper lab exposes deterministic venue scenarios without guest execution', async ({ page }) => {
  const base = {
    instrument_type: 'equity', venue_name: 'Scenario venue', venue_country_code: 'US',
    session_state: 'open_scenario', tick_size: 0.01, lot_size: 1,
    fractional_simulation_enabled: false, partial_fill_simulation_enabled: true,
    settlement_days: 1, available_quantity: 250, quote_status: 'available_scenario',
    quote_observed_at: '2026-09-09T12:00:00Z', commission_bps: 5,
    exchange_fee_bps: 1, tax_assumption_bps: 2, cost_status: 'modeled_scenario',
    rule_version: 'phase-8b-v1', quote_version: 'phase-8b-v1',
  }
  await page.route('**/rest/v1/international_paper_market_catalog*', (route) => route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify([
      { ...base, listing_id: 1, listing_key: 'XNSE:RELIANCE', display_symbol: 'RELIANCE', instrument_name: 'Reliance Industries scenario', quote_currency: 'INR', mic_code: 'XNSE', venue_country_code: 'IN', settlement_days: 2, scenario_price: 2915.25 },
      { ...base, listing_id: 2, listing_key: 'XNAS:QQQ', display_symbol: 'QQQ', instrument_name: 'Nasdaq-100 ETF scenario', instrument_type: 'etf', quote_currency: 'USD', mic_code: 'XNAS', scenario_price: 487.5 },
    ]),
  }))

  await page.goto('/#international-paper')
  await expect(page.getByRole('heading', { level: 1, name: 'International paper trading lab' })).toBeVisible()
  await expect(page.getByRole('heading', { level: 2, name: 'International multi-asset paper trading' })).toBeVisible()
  await expect(page.getByText('No broker or real-money path exists')).toBeVisible()
  await expect(page.getByText('XNSE · INR')).toBeVisible()
  await expect(page.getByText('XNAS · USD')).toBeVisible()
  await expect(page.getByText('Private simulation account required')).toBeVisible()
  await expect(page.getByRole('button', { name: /convert|simulate venue order|reconcile|create simulation/i })).toHaveCount(0)
})

test('options paper lab explains bounded risk without granting guest options permission', async ({ page }) => {
  const base = {
    underlying_listing_id: 1, underlying_listing_key: 'XNAS:AAPL', underlying_symbol: 'AAPL',
    underlying_name: 'Apple common equity reference', underlying_scenario_price: 250,
    quote_currency: 'USD', mic_code: 'XNAS', expires_on: '2030-12-20', contract_multiplier: 100,
    volume: 1000, open_interest: 8000, implied_volatility: 0.28,
    gamma: 0.018, theta: -0.07, vega: 0.21,
    quote_observed_at: '2026-09-09T00:00:00Z', freshness_status: 'scenario_current',
    corporate_action_adjusted: false, scenario_version: 'options-chain-v1',
  }
  await page.route('**/rest/v1/options_paper_chain_catalog*', (route) => route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify([
      { ...base, contract_id: 1, contract_symbol: 'AAPL301220C00240000', option_type: 'call', strike: 240, bid: 13, ask: 14, delta: 0.68 },
      { ...base, contract_id: 2, contract_symbol: 'AAPL301220C00260000', option_type: 'call', strike: 260, bid: 7, ask: 8, delta: 0.43 },
      { ...base, contract_id: 3, contract_symbol: 'AAPL301220P00240000', option_type: 'put', strike: 240, bid: 6, ask: 7, delta: -0.32 },
      { ...base, contract_id: 4, contract_symbol: 'AAPL301220P00260000', option_type: 'put', strike: 260, bid: 12, ask: 13, delta: -0.57 },
    ]),
  }))

  await page.goto('/#options-paper')
  await expect(page.getByRole('heading', { level: 2, name: 'Defined-risk options paper lab' })).toBeVisible()
  await expect(page.getByText('Options permission is never granted here')).toBeVisible()
  await expect(page.getByText('Educational strategy builder')).toBeVisible()
  await expect(page.getByText('$700.00')).toBeVisible()
  await expect(page.getByText('$1,300.00')).toBeVisible()
  await expect(page.getByRole('img', { name: /Estimated profit and loss payoff/ })).toBeVisible()
  await expect(page.getByText('Educational display permitted · no live display rights')).toBeVisible()
  await expect(page.getByText('Private options simulation account required')).toBeVisible()
  await expect(page.getByRole('button', { name: /save defined-risk|record lifecycle|reconcile options|create education/i })).toHaveCount(0)
})

test('payment safety maps money-movement readiness, sandbox lifecycle, compliance, beneficiary intervention and corridor transparency', async ({ page }) => {
  const routeBase = {
    corridor_id: 1,
    corridor_code: 'USD-INR',
    source_currency: 'USD',
    destination_currency: 'INR',
    fx_symbol: 'USDINR',
    rate_operation: 'direct',
    provider_rate_mode: 'sandbox_model',
    tax_status: 'unavailable',
    estimated_tax_bps: null,
    tax_explanation: 'Tax depends on customer and corridor facts and is not available in this reference-only phase.',
    availability: 'reference_only',
    availability_reason: 'Licensed provider production connectivity and route approval are not configured.',
    max_reference_age_minutes: 60,
    provider_connectivity_enabled: false,
    beneficiary_collection_enabled: false,
    quote_acceptance_enabled: false,
    automatic_route_selection_enabled: false,
    transfer_creation_enabled: false,
    payment_execution_enabled: false,
    money_movement_enabled: false,
    custody_enabled: false,
    settlement_enabled: false,
  }
  await page.route('**/rest/v1/payment_corridor_intelligence*', (route) => route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify([
      { ...routeBase, id: 1, route_code: 'USD-INR-ECONOMY', provider_label: 'Economy sandbox provider model', delivery_tier: 'economy', provider_spread_bps: 25, variable_fee_bps: 30, fixed_fee: 0.35, minimum_fee: 0.75, eta_min_minutes: 60, eta_max_minutes: 90 },
      { ...routeBase, id: 2, route_code: 'USD-INR-PRIORITY', provider_label: 'Priority sandbox provider model', delivery_tier: 'priority', provider_spread_bps: 40, variable_fee_bps: 20, fixed_fee: 0.75, minimum_fee: 1.25, eta_min_minutes: 15, eta_max_minutes: 45 },
    ]),
  }))
  await page.route('**/rest/v1/market_assets*', (route) => route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify([{ id: 1, symbol: 'USDINR', name: 'US Dollar / Indian Rupee', asset_type: 'forex', currency: 'INR', market_observations: [{ observed_at: new Date().toISOString(), price: 83.25, change_percent: 0.1, source: 'test-reference' }] }]),
  }))
  const protectionBase = {
    description: 'Synthetic protection rule used by the browser contract.',
    severity: 'critical',
    outcome: 'blocked',
    cooling_off_hours: 0,
    required_action: 'Stop and independently verify the recipient using a trusted channel.',
    data_mode: 'synthetic_rehearsal',
    real_beneficiary_collection_enabled: false,
    beneficiary_identifier_storage_enabled: false,
    validation_provider_connectivity_enabled: false,
    beneficiary_creation_enabled: false,
    duplicate_override_enabled: false,
    cooling_off_bypass_enabled: false,
    quote_acceptance_enabled: false,
    transfer_creation_enabled: false,
    payment_execution_enabled: false,
    money_movement_enabled: false,
  }
  await page.route('**/rest/v1/payment_beneficiary_protection_reference*', (route) => route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify([
      { ...protectionBase, id: 1, rule_code: 'RECENT_DETAILS_CHANGE', category: 'cooling_off', signal_key: 'recent_details_change', title: 'Recently changed payment details', severity: 'high', outcome: 'cooling_off', cooling_off_hours: 24, customer_message: 'Recently changed details trigger a 24-hour protection pause.', priority: 40 },
      { ...protectionBase, id: 2, rule_code: 'UNVERIFIED_CHANNEL_CHANGE', category: 'scam', signal_key: 'unverified_channel_change', title: 'Unverified channel change', customer_message: 'Unverified channel changes are a common invoice-redirection warning.', priority: 50 },
    ]),
  }))
  const complianceBase = {
    corridor_id: 1,
    corridor_code: 'USD-INR',
    source_currency: 'USD',
    destination_currency: 'INR',
    customer_type: 'both',
    description: 'Synthetic compliance requirement used by the browser contract.',
    evidence_required: 'Synthetic evidence only; no customer or provider data is processed.',
    customer_action: 'Review this illustrative requirement without entering identity or payment data.',
    review_owner: 'financial_crime_operations',
    outcome: 'review_required',
    data_mode: 'synthetic_case_rehearsal',
    real_identity_collection_enabled: false,
    document_upload_enabled: false,
    pii_storage_enabled: false,
    compliance_provider_connectivity_enabled: false,
    live_sanctions_screening_enabled: false,
    transaction_monitoring_connectivity_enabled: false,
    travel_rule_transmission_enabled: false,
    compliance_case_writes_enabled: false,
    automated_clearance_enabled: false,
    manual_override_enabled: false,
    quote_acceptance_enabled: false,
    transfer_creation_enabled: false,
    payment_execution_enabled: false,
    money_movement_enabled: false,
  }
  await page.route('**/rest/v1/payment_compliance_orchestration_reference*', (route) => route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify([
      { ...complianceBase, id: 1, workflow_code: 'USD-INR-KYC', customer_type: 'individual', stage_key: 'kyc', title: 'Individual identity and residency', review_owner: 'identity_operations', priority: 10 },
      { ...complianceBase, id: 7, workflow_code: 'USD-INR-KYB', customer_type: 'business', stage_key: 'kyb', title: 'Business identity and controllers', review_owner: 'identity_operations', priority: 10 },
      { ...complianceBase, id: 2, workflow_code: 'USD-INR-AML', stage_key: 'aml', title: 'AML risk assessment', priority: 20 },
      { ...complianceBase, id: 3, workflow_code: 'USD-INR-SANCTIONS', stage_key: 'sanctions', title: 'Sanctions and watchlist screening', review_owner: 'sanctions_operations', outcome: 'blocked', priority: 30 },
      { ...complianceBase, id: 4, workflow_code: 'USD-INR-TXMON', stage_key: 'transaction_monitoring', title: 'Transaction-monitoring controls', review_owner: 'transaction_monitoring_operations', priority: 40 },
      { ...complianceBase, id: 5, workflow_code: 'USD-INR-TRAVELRULE', stage_key: 'travel_rule', title: 'Travel-rule applicability', review_owner: 'travel_rule_operations', outcome: 'blocked', priority: 50 },
      { ...complianceBase, id: 6, workflow_code: 'USD-INR-AUDIT', stage_key: 'audit', title: 'Audit evidence and decision trace', review_owner: 'compliance_assurance', priority: 60 },
    ]),
  }))
  const transferStageBase = {
    corridor_id: 1,
    corridor_code: 'USD-INR',
    source_currency: 'USD',
    destination_currency: 'INR',
    description: 'Synthetic sandbox transfer stage used by the browser contract.',
    evidence_required: 'Synthetic lifecycle evidence only; no customer, provider or financial data is processed.',
    safe_response: 'Review the illustrative evidence and keep every operational write disabled.',
    responsible_owner: 'payment_operations',
    data_mode: 'synthetic_transfer_rehearsal',
    licensed_partner_sandbox_reference_enabled: true,
    double_entry_preview_enabled: true,
    real_customer_data_enabled: false,
    real_beneficiary_data_enabled: false,
    provider_sandbox_connectivity_enabled: false,
    browser_transfer_creation_enabled: false,
    service_transfer_creation_enabled: false,
    webhook_ingestion_enabled: false,
    financial_ledger_posting_enabled: false,
    retry_execution_enabled: false,
    reconciliation_write_enabled: false,
    rescue_operator_action_enabled: false,
    dispute_case_writes_enabled: false,
    refund_execution_enabled: false,
    production_provider_connectivity_enabled: false,
    quote_acceptance_enabled: false,
    payment_execution_enabled: false,
    money_movement_enabled: false,
    customer_funding_enabled: false,
    custody_enabled: false,
    settlement_enabled: false,
  }
  await page.route('**/rest/v1/payment_sandbox_transfer_lifecycle_reference*', (route) => route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify([
      { ...transferStageBase, id: 1, stage_code: 'USD-INR-IDEMP', stage_key: 'idempotency', title: 'Idempotency and duplicate suppression', rehearsal_outcome: 'deduplicated', responsible_owner: 'platform_reliability', priority: 10 },
      { ...transferStageBase, id: 2, stage_code: 'USD-INR-SUBMIT', stage_key: 'sandbox_submission', title: 'Licensed-partner sandbox hand-off', rehearsal_outcome: 'acknowledged', priority: 20 },
      { ...transferStageBase, id: 3, stage_code: 'USD-INR-WEBHOOK', stage_key: 'webhook_verification', title: 'Signed webhook verification', rehearsal_outcome: 'signature_verified', responsible_owner: 'platform_reliability', priority: 30 },
      { ...transferStageBase, id: 4, stage_code: 'USD-INR-LEDGER', stage_key: 'double_entry_ledger', title: 'Currency-separated double-entry journals', rehearsal_outcome: 'balanced', responsible_owner: 'financial_control', priority: 40 },
      { ...transferStageBase, id: 5, stage_code: 'USD-INR-RETRY', stage_key: 'retry_policy', title: 'Bounded retry and ambiguity policy', rehearsal_outcome: 'bounded', responsible_owner: 'platform_reliability', priority: 50 },
      { ...transferStageBase, id: 6, stage_code: 'USD-INR-RECON', stage_key: 'reconciliation', title: 'Provider and ledger reconciliation', rehearsal_outcome: 'matched', responsible_owner: 'financial_control', priority: 60 },
      { ...transferStageBase, id: 7, stage_code: 'USD-INR-RESCUE', stage_key: 'rescue_mode', title: 'Rescue-mode hold and recovery', rehearsal_outcome: 'standby', priority: 70 },
      { ...transferStageBase, id: 8, stage_code: 'USD-INR-DISPUTE', stage_key: 'dispute', title: 'Dispute evidence and customer protection', rehearsal_outcome: 'review_ready', responsible_owner: 'customer_protection', priority: 80 },
      { ...transferStageBase, id: 9, stage_code: 'USD-INR-REFUND', stage_key: 'refund', title: 'Refund and balanced reversal plan', rehearsal_outcome: 'review_ready', responsible_owner: 'financial_control', priority: 90 },
    ]),
  }))
  const ledgerBase = {
    corridor_id: 1,
    corridor_code: 'USD-INR',
    source_currency: 'USD',
    destination_currency: 'INR',
    data_mode: 'synthetic_transfer_rehearsal',
    double_entry_preview_enabled: true,
    financial_ledger_posting_enabled: false,
    refund_execution_enabled: false,
    payment_execution_enabled: false,
    money_movement_enabled: false,
    narrative: 'Synthetic double-entry template used by the browser contract.',
  }
  await page.route('**/rest/v1/payment_sandbox_ledger_reference*', (route) => route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify([
      { ...ledgerBase, id: 1, posting_code: 'USD-INR-SRC-DR', journal_key: 'source_funding', currency_role: 'source', account_code: 'sandbox_cash_control', entry_side: 'debit', amount_basis: 'source_amount', priority: 10 },
      { ...ledgerBase, id: 2, posting_code: 'USD-INR-SRC-CR', journal_key: 'source_funding', currency_role: 'source', account_code: 'sandbox_transfer_liability', entry_side: 'credit', amount_basis: 'source_amount', priority: 20 },
      { ...ledgerBase, id: 3, posting_code: 'USD-INR-DST-DR', journal_key: 'destination_obligation', currency_role: 'destination', account_code: 'sandbox_fx_bridge_control', entry_side: 'debit', amount_basis: 'destination_before_tax', priority: 10 },
      { ...ledgerBase, id: 4, posting_code: 'USD-INR-DST-CR', journal_key: 'destination_obligation', currency_role: 'destination', account_code: 'sandbox_payout_payable', entry_side: 'credit', amount_basis: 'destination_before_tax', priority: 20 },
    ]),
  }))
  const moneyMovementRequirementBase = {
    corridor_id: 1,
    corridor_code: 'USD-INR',
    source_currency: 'USD',
    destination_currency: 'INR',
    summary: 'Corridor-specific approval evidence is required before any production capability could be considered.',
    evidence_expected: 'Dated, independently reviewed and accountable approval evidence with a defined validity window.',
    activation_blocking: true,
    evidence_status: 'missing',
    reviewed_at: null,
    valid_until: null,
    approval_current: false,
    activation_status: 'blocked',
    manual_activation_review_required: true,
    production_partner_connectivity_enabled: false,
    safeguarding_account_activation_enabled: false,
    customer_funding_enabled: false,
    transfer_creation_enabled: false,
    financial_ledger_posting_enabled: false,
    payment_execution_enabled: false,
    money_movement_enabled: false,
    custody_enabled: false,
    settlement_enabled: false,
    automatic_activation_enabled: false,
  }
  const moneyMovementRequirements = [
    ['LEGAL', 'legal_authorization', 'legal', 'Corridor legal authorization', 'legal_compliance'],
    ['PARTNER', 'regulated_partner_agreement', 'partner', 'Regulated partner agreement', 'partner_management'],
    ['CERT', 'partner_production_certification', 'partner', 'Partner production certification', 'partner_management'],
    ['SAFEGUARD', 'safeguarding_account_structure', 'safeguarding', 'Safeguarding account structure', 'financial_control'],
    ['RECON', 'customer_funds_reconciliation', 'safeguarding', 'Customer-funds reconciliation', 'financial_control'],
    ['KYC', 'kyc_kyb_program', 'compliance', 'KYC and KYB operating approval', 'financial_crime_operations'],
    ['AML', 'aml_sanctions_monitoring', 'compliance', 'AML, sanctions and monitoring approval', 'financial_crime_operations'],
    ['SOF', 'source_of_funds_controls', 'compliance', 'Source-of-funds controls', 'financial_crime_operations'],
    ['SECURITY', 'security_privacy_review', 'security', 'Security and privacy approval', 'security_privacy'],
    ['TREASURY', 'treasury_liquidity_fx_controls', 'treasury', 'Treasury, liquidity and FX controls', 'treasury'],
    ['RESILIENCE', 'operational_resilience', 'operations', 'Operational resilience and recovery', 'payment_operations'],
    ['REDRESS', 'customer_protection_redress', 'customer_protection', 'Customer protection and redress', 'customer_protection'],
  ].map(([suffix, requirementKey, domain, title, responsibleOwner], index) => ({
    ...moneyMovementRequirementBase,
    id: index + 1,
    requirement_code: `USD-INR-${suffix}`,
    requirement_key: requirementKey,
    domain,
    title,
    responsible_owner: responsibleOwner,
    display_order: (index + 1) * 10,
  }))
  await page.route('**/rest/v1/payment_money_movement_readiness_reference*', (route) => route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify(moneyMovementRequirements),
  }))

  await page.goto('/#payments')
  await expect(page.getByRole('heading', { level: 3, name: 'Production money movement remains blocked' })).toBeVisible()
  const moneyMovementSummary = page.locator('.money-movement-readiness-summary')
  await expect(moneyMovementSummary.getByText('0 of 12', { exact: true })).toBeVisible()
  await expect(moneyMovementSummary.getByText('8', { exact: true })).toBeVisible()
  await expect(page.getByRole('heading', { level: 4, name: 'Safeguarding account structure', exact: true })).toBeVisible()
  await expect(page.getByRole('heading', { level: 4, name: 'Security and privacy approval', exact: true })).toBeVisible()
  await expect(page.getByText(/Approval evidence is informational and append-only/)).toBeVisible()
  await expect(page.getByRole('heading', { level: 3, name: 'Rehearse the transfer lifecycle without moving money' })).toBeVisible()
  await expect(page.getByText('Licensed-partner sandbox reference')).toBeVisible()
  const transferDecision = page.locator('.sandbox-transfer-decision')
  await expect(transferDecision.getByText('rescue review', { exact: true })).toBeVisible()
  await expect(page.getByText('9 of 9', { exact: true })).toBeVisible()
  await expect(page.getByText('2 of 2', { exact: true })).toBeVisible()
  await expect(page.getByRole('heading', { level: 4, name: 'Provider and ledger reconciliation', exact: true })).toBeVisible()
  await expect(page.getByRole('heading', { level: 4, name: 'Rescue-mode hold and recovery', exact: true })).toBeVisible()
  await expect(page.locator('.sandbox-ledger-grid article')).toHaveCount(2)
  await expect(page.getByText('Balanced', { exact: true })).toHaveCount(2)
  await page.getByLabel('Synthetic lifecycle scenario').selectOption('duplicate_retry')
  await expect(transferDecision.getByText('duplicate suppressed', { exact: true })).toBeVisible()
  await expect(page.getByText(/No second transfer was created/)).toBeVisible()
  await page.getByLabel('Synthetic lifecycle scenario').selectOption('webhook_replay')
  await expect(transferDecision.getByText('webhook rejected', { exact: true })).toBeVisible()
  await expect(page.getByText(/Webhook replay rejected before state or ledger changes/)).toBeVisible()
  await page.getByLabel('Synthetic lifecycle scenario').selectOption('dispute_refund')
  await expect(transferDecision.getByText('refund review', { exact: true })).toBeVisible()
  await expect(page.getByText(/No case or refund was created/)).toBeVisible()
  await expect(page.getByRole('heading', { level: 3, name: 'Map compliance gates before any payment' })).toBeVisible()
  await expect(page.getByText('No documents, identities or live screening')).toBeVisible()
  await expect(page.getByText('Compliance activation blocked', { exact: true })).toBeVisible()
  await expect(page.getByText('6 of 6', { exact: true })).toBeVisible()
  await expect(page.getByRole('heading', { level: 4, name: 'Sanctions and watchlist screening', exact: true })).toBeVisible()
  await expect(page.getByRole('heading', { level: 4, name: 'Travel-rule applicability', exact: true })).toBeVisible()
  await expect(page.getByText(/case writes, automated clearance and manual overrides are disabled/)).toBeVisible()
  await page.getByLabel('Synthetic customer journey').selectOption('business')
  await expect(page.getByRole('heading', { level: 4, name: 'Business identity and controllers', exact: true })).toBeVisible()
  await expect(page.getByRole('heading', { level: 4, name: 'Individual identity and residency', exact: true })).toHaveCount(0)
  await expect(page.getByText('6 of 6', { exact: true })).toBeVisible()
  await expect(page.getByRole('heading', { level: 3, name: 'See the intervention before the payment' })).toBeVisible()
  await expect(page.getByText('No names, accounts or addresses')).toBeVisible()
  await expect(page.locator('.beneficiary-protection').getByText('Blocked', { exact: true })).toBeVisible()
  await expect(page.getByRole('heading', { level: 4, name: 'Recently changed payment details', exact: true })).toBeVisible()
  await expect(page.getByRole('heading', { level: 4, name: 'Unverified channel change', exact: true })).toBeVisible()
  await expect(page.getByText(/Real beneficiary data is neither requested nor stored/)).toBeVisible()
  await expect(page.getByText('Tax unavailable—not shown as zero')).toBeVisible()
  await expect(page.locator('.corridor-route-card')).toHaveCount(2)
  await expect(page.getByText('Sandbox provider-model rate')).toHaveCount(2)
  await expect(page.getByText('Estimated delivered before unknown tax')).toHaveCount(2)
  await expect(page.getByRole('button', { name: /select|accept|transfer|pay|execute|submit|clear|approve/i })).toHaveCount(0)
})

test('hash navigation renders one focused product workspace at a time', async ({ page }) => {
  await page.goto('/#forecasts')
  await expect(page.getByRole('heading', { level: 1, name: 'Forecast governance dashboard' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Probabilistic market outlook' })).toBeVisible()
  await expect(page.locator('#stock-research')).toHaveCount(0)
  await expect(page.locator('#paper-investing')).toHaveCount(0)

  await page.goto('/#stock-research')
  await expect(page.getByRole('heading', { level: 1, name: 'Interactive stock intelligence' })).toBeVisible()
  await expect(page.locator('#stock-research')).toBeVisible()
  await expect(page.locator('#forecasts')).toHaveCount(0)
})

test('beta hardening supports accessible recovery review without regulated activation', async ({ page }) => {
  await page.goto('/#beta-hardening')
  await expect(page.getByRole('heading', { level: 1, name: 'Beta hardening center' })).toBeVisible()
  await expect(page.getByRole('heading', { level: 2, name: 'Customer-safe release closure' })).toBeVisible()
  const confirmations = page.getByRole('checkbox', { name: /Confirm .* drill reviewed/ })
  await expect(confirmations).toHaveCount(4)
  await confirmations.first().check()
  await expect(page.getByText('1 of 4 recovery drills reviewed')).toBeVisible()
  await expect(page.getByText('No execution or money movement')).toBeVisible()
  await expect(page.getByRole('button', { name: /deploy|activate|submit order|send payment/i })).toHaveCount(0)
})

test('shared product data loads only for the active workspace', async ({ page }) => {
  const sharedDataPaths: string[] = []
  page.on('request', (request) => {
    const path = new URL(request.url()).pathname
    if (
      /\/rest\/v1\/(market_assets|market_observations|trade_observations|display_qualified_market_forecasts|equity_research_dashboard|global_venue_instrument_reference|international_paper_market_catalog|options_paper_chain_catalog)/.test(
        path,
      )
    ) {
      sharedDataPaths.push(path)
    }
  })

  await page.goto('/#beta-operations')
  await expect(page.getByRole('heading', { level: 1, name: 'Beta launch center' })).toBeVisible()
  await page.waitForTimeout(250)
  expect(sharedDataPaths).toEqual([])

  await page.goto('/#approved-pilot')
  await expect(page.getByRole('heading', { level: 1, name: 'Private pilot workspace' })).toBeVisible()
  await page.waitForTimeout(250)
  expect(sharedDataPaths).toEqual([])

  await page.goto('/#beta-hardening')
  await expect(page.getByRole('heading', { level: 1, name: 'Beta hardening center' })).toBeVisible()
  await page.waitForTimeout(250)
  expect(sharedDataPaths).toEqual([])

  await page.goto('/#international-paper')
  await expect(page.getByRole('heading', { level: 1, name: 'International paper trading lab' })).toBeVisible()
  await expect.poll(
    () => sharedDataPaths.some((path) => path.includes('/international_paper_market_catalog')),
  ).toBe(true)
  expect(sharedDataPaths.some((path) => path.includes('/market_assets'))).toBe(false)
  expect(sharedDataPaths.some((path) => path.includes('/global_venue_instrument_reference'))).toBe(false)

  await page.goto('/#options-paper')
  await expect(page.getByRole('heading', { level: 1, name: 'Defined-risk options paper lab' })).toBeVisible()
  await expect.poll(
    () => sharedDataPaths.some((path) => path.includes('/options_paper_chain_catalog')),
  ).toBe(true)
  expect(sharedDataPaths.some((path) => path.includes('/market_assets'))).toBe(false)
  expect(sharedDataPaths.some((path) => path.includes('/global_venue_instrument_reference'))).toBe(false)

  await page.goto('/#global-access')
  await expect(page.getByRole('heading', { level: 1, name: 'Venue and instrument access map' })).toBeVisible()
  await expect.poll(
    () => sharedDataPaths.some((path) => path.includes('/global_venue_instrument_reference')),
  ).toBe(true)
  expect(sharedDataPaths.some((path) => path.includes('/market_assets'))).toBe(false)
  expect(sharedDataPaths.some((path) => path.includes('/equity_research_dashboard'))).toBe(false)

  await page.goto('/#forecasts')
  await expect(page.getByRole('heading', { level: 1, name: 'Forecast governance dashboard' })).toBeVisible()
  await expect.poll(
    () => sharedDataPaths.some((path) => path.includes('/display_qualified_market_forecasts')),
  ).toBe(true)
  expect(sharedDataPaths.some((path) => path.includes('/market_assets'))).toBe(false)
  expect(sharedDataPaths.some((path) => path.includes('/trade_observations'))).toBe(false)
  expect(
    sharedDataPaths.some((path) => path.includes('/equity_research_dashboard')),
  ).toBe(false)
})

test('Trust Center verifies evidence, local activity and safety boundaries', async ({ page }) => {
  await page.goto('/#trust-center')
  await expect(page.getByRole('heading', { level: 1, name: 'Trust and activity center' })).toBeVisible()
  await expect(page.getByRole('heading', { level: 2, name: 'Evidence you can verify' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Forecast receipt' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Brokerage preview receipt' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Cross-border quote receipt' })).toBeVisible()
  await expect(page.locator('.trust-boundary').filter({ hasText: 'Live orders hard locked' })).toBeVisible()
  await expect(page.locator('.trust-boundary').filter({ hasText: 'No money movement' })).toBeVisible()
  await expect(page.getByRole('button', { name: /execute|place live|submit live|send money/i })).toHaveCount(0)

  const professional = page.getByRole('button', { name: 'Professional' })
  await professional.click()
  await expect(professional).toHaveAttribute('aria-pressed', 'true')
  expect(await page.evaluate(() => localStorage.getItem('tradepulse-trust-mode-v1'))).toBe('professional')

  await page.goto('/#forecasts')
  await expect(page.getByRole('heading', { level: 1, name: 'Forecast governance dashboard' })).toBeVisible()
  await page.goto('/#trust-center')
  await expect(page.getByRole('link', { name: 'Forecasts' })).toBeVisible()

  const safeContext = page.getByLabel('Safe support context')
  await expect(safeContext).toContainText('Release: Phase 5G controlled beta')
  await expect(safeContext).toContainText('Sensitive data: omitted')
  await page.getByRole('button', { name: 'Clear local activity' }).click()
  await expect(page.getByText('No local workspace activity recorded.')).toBeVisible()
})

test('Analytics Studio exposes governed interactive reporting controls', async ({ page }) => {
  await page.goto('/#analytics-studio')
  await expect(page.getByRole('heading', { level: 1, name: 'Governed Analytics Studio' })).toBeVisible()
  await expect(page.getByRole('heading', { level: 2, name: 'Governed Analytics Studio', exact: true })).toBeVisible()
  await expect(page.getByLabel('Subject area')).toBeVisible()
  await expect(page.getByLabel('Search report')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Save view' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Export CSV' })).toBeDisabled()
  await expect(page.getByText('Snowflake adapter: not connected')).toBeVisible()
  await expect(page.getByText('Semantic metric dictionary')).toBeVisible()
  await expect(page.locator('#forecasts')).toHaveCount(0)
})
