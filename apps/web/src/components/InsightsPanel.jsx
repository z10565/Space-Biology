import { 
  Brain, 
  TrendingUp, 
  AlertTriangle, 
  Users, 
  Rocket, 
  Lightbulb,
  CheckCircle,
  XCircle,
  Loader2,
  Star
} from 'lucide-react';

export default function InsightsPanel({ insights, loading, generating }) {
  const getInsightIcon = (type) => {
    switch (type) {
      case 'progress':
        return TrendingUp;
      case 'gap':
        return AlertTriangle;
      case 'consensus':
        return Users;
      case 'actionable':
        return Rocket;
      default:
        return Lightbulb;
    }
  };

  const getInsightColor = (type) => {
    switch (type) {
      case 'progress':
        return 'text-green-600 bg-green-100';
      case 'gap':
        return 'text-red-600 bg-red-100';
      case 'consensus':
        return 'text-blue-600 bg-blue-100';
      case 'actionable':
        return 'text-purple-600 bg-purple-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getConfidenceColor = (score) => {
    if (score >= 0.8) return 'text-green-600';
    if (score >= 0.6) return 'text-yellow-600';
    return 'text-red-600';
  };

  if (loading || generating) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
        <span className="ml-2 text-gray-600">
          {generating ? 'Generating AI insights...' : 'Loading insights...'}
        </span>
      </div>
    );
  }

  if (!insights || insights.length === 0) {
    return (
      <div className="text-center py-12">
        <Brain className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">No insights available</h3>
        <p className="text-gray-500">Generate AI insights using the buttons above to discover patterns and opportunities.</p>
      </div>
    );
  }

  // Group insights by type
  const groupedInsights = insights.reduce((acc, insight) => {
    const type = insight.type || 'other';
    if (!acc[type]) acc[type] = [];
    acc[type].push(insight);
    return acc;
  }, {});

  const typeLabels = {
    progress: 'Scientific Progress',
    gap: 'Knowledge Gaps',
    consensus: 'Areas of Consensus',
    disagreement: 'Areas of Disagreement',
    actionable: 'Mission Insights',
    other: 'Other Insights'
  };

  return (
    <div className="space-y-8">
      {Object.entries(groupedInsights).map(([type, typeInsights]) => {
        const Icon = getInsightIcon(type);
        const colorClass = getInsightColor(type);
        
        return (
          <div key={type} className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className={`p-2 rounded-lg ${colorClass}`}>
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">
                {typeLabels[type] || type}
              </h3>
              <span className="px-2 py-1 bg-gray-100 text-gray-600 text-sm rounded-full">
                {typeInsights.length}
              </span>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-1">
              {typeInsights.map((insight, index) => (
                <div key={insight.id || index} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-3">
                    <h4 className="text-lg font-medium text-gray-900 flex-1">
                      {insight.title}
                    </h4>
                    
                    {insight.confidence_score && (
                      <div className="flex items-center space-x-1 ml-4">
                        <Star className={`h-4 w-4 ${getConfidenceColor(insight.confidence_score)}`} />
                        <span className={`text-sm font-medium ${getConfidenceColor(insight.confidence_score)}`}>
                          {Math.round(insight.confidence_score * 100)}%
                        </span>
                      </div>
                    )}
                  </div>

                  <p className="text-gray-700 leading-relaxed mb-4">
                    {insight.description}
                  </p>

                  {insight.mission_impact && (
                    <div className="mb-4">
                      <h5 className="font-medium text-gray-900 mb-2">Mission Impact</h5>
                      <p className="text-sm text-gray-700 bg-blue-50 p-3 rounded-lg">
                        {insight.mission_impact}
                      </p>
                    </div>
                  )}

                  {insight.supporting_evidence && insight.supporting_evidence.length > 0 && (
                    <div className="mb-4">
                      <h5 className="font-medium text-gray-900 mb-2">Supporting Evidence</h5>
                      <ul className="space-y-1">
                        {insight.supporting_evidence.map((evidence, evidenceIndex) => (
                          <li key={evidenceIndex} className="text-sm text-gray-700 flex items-start space-x-2">
                            <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <span>{evidence}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {insight.supporting_publication_titles && insight.supporting_publication_titles.length > 0 && insight.supporting_publication_titles[0] && (
                    <div>
                      <h5 className="font-medium text-gray-900 mb-2">Related Publications</h5>
                      <div className="flex flex-wrap gap-2">
                        {insight.supporting_publication_titles.filter(title => title).slice(0, 3).map((title, titleIndex) => (
                          <span key={titleIndex} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                            {title.length > 50 ? `${title.substring(0, 50)}...` : title}
                          </span>
                        ))}
                        {insight.supporting_publication_titles.filter(title => title).length > 3 && (
                          <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                            +{insight.supporting_publication_titles.filter(title => title).length - 3} more
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  {insight.created_at && (
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <span className="text-xs text-gray-500">
                        Generated on {new Date(insight.created_at).toLocaleDateString()}
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}