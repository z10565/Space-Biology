import sql from "@/app/api/utils/sql";

// Get a single publication by ID
export async function GET(request, { params }) {
  try {
    const { id } = params;

    const [publication] = await sql`
      SELECT p.*,
             array_agg(DISTINCT rt.name) as themes,
             array_agg(DISTINCT e.name) as related_entities
      FROM publications p
      LEFT JOIN publication_themes pt ON p.id = pt.publication_id
      LEFT JOIN research_themes rt ON pt.theme_id = rt.id
      LEFT JOIN entity_relationships er ON p.id = er.publication_id
      LEFT JOIN entities e ON er.source_entity_id = e.id OR er.target_entity_id = e.id
      WHERE p.id = ${id}
      GROUP BY p.id
    `;

    if (!publication) {
      return Response.json({ error: 'Publication not found' }, { status: 404 });
    }

    return Response.json(publication);
  } catch (error) {
    console.error('Error fetching publication:', error);
    return Response.json({ error: 'Failed to fetch publication' }, { status: 500 });
  }
}

// Update a publication
export async function PUT(request, { params }) {
  try {
    const { id } = params;
    const body = await request.json();
    
    const updateFields = [];
    const updateValues = [];
    let paramCount = 0;

    // Build dynamic update query
    const allowedFields = [
      'title', 'authors', 'abstract', 'publication_date', 'journal', 'doi', 'url',
      'keywords', 'experiment_type', 'organism', 'mission_relevance', 'ai_summary',
      'key_findings', 'methodology', 'impact_score', 'citation_count'
    ];

    for (const field of allowedFields) {
      if (body[field] !== undefined) {
        paramCount++;
        updateFields.push(`${field} = $${paramCount}`);
        updateValues.push(body[field]);
      }
    }

    if (updateFields.length === 0) {
      return Response.json({ error: 'No valid fields to update' }, { status: 400 });
    }

    // Add updated_at
    paramCount++;
    updateFields.push(`updated_at = $${paramCount}`);
    updateValues.push(new Date().toISOString());

    // Add id for WHERE clause
    paramCount++;
    updateValues.push(id);

    const query = `
      UPDATE publications 
      SET ${updateFields.join(', ')}
      WHERE id = $${paramCount}
      RETURNING *
    `;

    const [publication] = await sql(query, updateValues);

    if (!publication) {
      return Response.json({ error: 'Publication not found' }, { status: 404 });
    }

    return Response.json(publication);
  } catch (error) {
    console.error('Error updating publication:', error);
    return Response.json({ error: 'Failed to update publication' }, { status: 500 });
  }
}

// Delete a publication
export async function DELETE(request, { params }) {
  try {
    const { id } = params;

    const [publication] = await sql`
      DELETE FROM publications 
      WHERE id = ${id}
      RETURNING *
    `;

    if (!publication) {
      return Response.json({ error: 'Publication not found' }, { status: 404 });
    }

    return Response.json({ message: 'Publication deleted successfully' });
  } catch (error) {
    console.error('Error deleting publication:', error);
    return Response.json({ error: 'Failed to delete publication' }, { status: 500 });
  }
}