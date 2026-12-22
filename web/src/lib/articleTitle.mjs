// A few journal feeds carry titles with spaces lost or stray hyphens left over
// from typesetting. The corrected wording is keyed by article id, and applies
// only while the feed still sends the faulty text, so a fix made at the journal
// takes over by itself.
const CORRECTIONS = {
  '10.63802/rjgms.V2.I2.333': ["`Yuanlongling Hakka Mountain Songs'", '"Yuanlongling Hakka Mountain Songs"'],
  '10.63802/csgs.V1.I1.258': [
    'Framework:A Multi-Task Neural Network Approach for Con-taminant Toxicity Prediction Based on Tox21Data',
    'Framework: A Multi-Task Neural Network Approach for Contaminant Toxicity Prediction Based on Tox21 Data',
  ],
  '10.63802/csgs.V1.I1.259': [
    'NationalTransport, Exposure, and Eco-Health Risks of6PPD',
    'National Transport, Exposure, and Eco-Health Risks of 6PPD',
  ],
  '10.63802/silence.V1.I1.251': ['andInstitutional', 'and Institutional'],
  '10.5281/zenodo.18666933': ['LearningCapability', 'Learning Capability'],
  '10.5281/zenodo.18681507': ['LargeModels: A Surveyon', 'Large Models: A Survey on'],
  '10.63802/tts.V1.2025.142': ['TaoistTwofold', 'Taoist Twofold'],
  '10.63802/grhas.v1.i3.65': ['Subjection:An', 'Subjection: An'],
};

export function correctArticleTitle(id, title) {
  const correction = CORRECTIONS[id];
  return correction ? title.replace(correction[0], correction[1]) : title;
}
