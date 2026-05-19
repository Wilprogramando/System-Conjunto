// ============================================
// CONFIGURAÇÃO DO SUPABASE
// ============================================

// 1. Instale a biblioteca:
// npm install @supabase/supabase-js

// 2. Crie um arquivo .env na raiz do projeto:
// VITE_SUPABASE_URL=https://yyaddmibegvonvwobmsx.supabase.co
// VITE_SUPABASE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inl5YWRkbWliZWd2b252d29ibXN4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzkxMzI1MzMsImV4cCI6MjA5NDcwODUzM30.0NDawqP8-RWq6EMbRhwVAxQVjOJwjnEvU-hp0StRiLc

// 3. Use o código abaixo em src/services/supabase.js:

import { createClient } from '@supabase/supabase-js';

// Carregar variáveis de ambiente
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_KEY;

// Verificar configuração
if (!supabaseUrl || !supabaseKey) {
  console.error('❌ ERRO: VITE_SUPABASE_URL e VITE_SUPABASE_KEY não estão configuradas!');
  console.error('Adicione em .env ou em Vercel → Settings → Environment Variables');
}

// Criar cliente Supabase
const supabase = createClient(supabaseUrl || '', supabaseKey || '');

console.log('✅ Supabase configurado:', supabaseUrl ? supabaseUrl.split('.')[0] + '...' : 'não configurado');

// ==================== EXEMPLO: HINOS ====================

export async function addHino(hino) {
  try {
    const { data, error } = await supabase
      .from('hinos')
      .insert([hino])
      .select('id');
    
    if (error) throw error;
    console.log('✅ Hino salvo:', hino.nome);
    return data?.[0]?.id || hino.id;
  } catch (error) {
    console.error('❌ Erro ao salvar hino:', error);
    throw error;
  }
}

export async function getAllHinos() {
  try {
    const { data, error } = await supabase
      .from('hinos')
      .select('*')
      .order('nome', { ascending: true });
    
    if (error) throw error;
    console.log('✅ Hinos carregados:', data?.length || 0);
    return data || [];
  } catch (error) {
    console.error('❌ Erro ao carregar hinos:', error);
    return [];
  }
}

export async function updateHino(hino) {
  try {
    const { error } = await supabase
      .from('hinos')
      .update(hino)
      .eq('id', hino.id);
    
    if (error) throw error;
    console.log('✅ Hino atualizado:', hino.nome);
  } catch (error) {
    console.error('❌ Erro ao atualizar hino:', error);
    throw error;
  }
}

export async function deleteHino(id) {
  try {
    const { error } = await supabase
      .from('hinos')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
    console.log('✅ Hino deletado');
  } catch (error) {
    console.error('❌ Erro ao deletar hino:', error);
    throw error;
  }
}

// ==================== EXEMPLO: REPERTÓRIOS ====================

export async function addRepertorio(repertorio) {
  try {
    const { data, error } = await supabase
      .from('repertorios')
      .insert([repertorio])
      .select('id');
    
    if (error) throw error;
    console.log('✅ Repertório salvo:', repertorio.nome);
    return data?.[0]?.id || repertorio.id;
  } catch (error) {
    console.error('❌ Erro ao salvar repertório:', error);
    throw error;
  }
}

export async function getAllRepertorios() {
  try {
    const { data, error } = await supabase
      .from('repertorios')
      .select('*')
      .order('data', { ascending: false });
    
    if (error) throw error;
    console.log('✅ Repertórios carregados:', data?.length || 0);
    return data || [];
  } catch (error) {
    console.error('❌ Erro ao carregar repertórios:', error);
    return [];
  }
}

export async function updateRepertorio(repertorio) {
  try {
    const { error } = await supabase
      .from('repertorios')
      .update(repertorio)
      .eq('id', repertorio.id);
    
    if (error) throw error;
    console.log('✅ Repertório atualizado');
  } catch (error) {
    console.error('❌ Erro ao atualizar repertório:', error);
    throw error;
  }
}

export async function deleteRepertorio(id) {
  try {
    const { error } = await supabase
      .from('repertorios')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
    console.log('✅ Repertório deletado');
  } catch (error) {
    console.error('❌ Erro ao deletar repertório:', error);
    throw error;
  }
}

// ==================== EXEMPLO: CONFIGURAÇÕES ====================

export async function getConfiguracoes() {
  try {
    const { data, error } = await supabase
      .from('configuracoes')
      .select('*')
      .eq('id', 'config')
      .maybeSingle();
    
    if (error && error.code !== 'PGRST116') throw error;
    if (data) console.log('✅ Configurações carregadas');
    return data || null;
  } catch (error) {
    console.error('❌ Erro ao carregar configurações:', error);
    return null;
  }
}

export async function saveConfiguracoes(config) {
  try {
    config.id = 'config';
    const { error } = await supabase
      .from('configuracoes')
      .upsert([config], { onConflict: 'id' });
    
    if (error) throw error;
    console.log('✅ Configurações salvas');
  } catch (error) {
    console.error('❌ Erro ao salvar configurações:', error);
    throw error;
  }
}

// ==================== STATUS ====================

export function getSupabaseStatus() {
  if (!supabaseUrl) return '❌ URL não configurada';
  if (!supabaseKey) return '❌ Chave não configurada';
  return '✅ Supabase conectado';
}

export { supabase as default };
