const { createClient } = require('@supabase/supabase-js')

const ADMIN_PASSWORD = 'MundialPapalote26'

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' }
  }

  try {
    const { password } = JSON.parse(event.body)

    if (password !== ADMIN_PASSWORD) {
      return {
        statusCode: 401,
        body: JSON.stringify({ error: 'Contraseña incorrecta' }),
      }
    }

    const supabase = createClient(
      process.env.SUPABASE_URL,
      process.env.SUPABASE_SERVICE_KEY
    )

    const { data, error } = await supabase
      .from('quinielas')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) throw error

    return {
      statusCode: 200,
      body: JSON.stringify({ data }),
    }
  } catch (error) {
    console.error('Admin fetch error:', error)
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Error al obtener datos' }),
    }
  }
}
