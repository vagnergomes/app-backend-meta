
class ClienteCultura {
    constructor(data = {}) {
        this.id = data.id; 
        this.cod_consultor = data.cod_consultor;
        this.nome_consultor = data.nome_consultor;
        this.cod_cliente = data.cod_cliente;
        this.nome_cliente = data.nome_cliente; 
        this.cod_cultura = data.cod_cultura;
        this.cultura = data.cultura;
        this.cod_unidade = data.cod_unidade;
        this.unidade = data.unidade;
        this.data = data.data;
        this.area = data.area;
        this.ano_base = data.ano_base;
        this.safra_tipo = data.safra_tipo;
        this.safra_base = data.safra_base;
        this.cod_pai = data.cod_pai;
        this.revisao = data.revisao;
        this.cod_cultura_rev = data.cod_cultura_rev;
        this.cultura_rev = data.cultura_rev;
        this.area_rev = data.area_rev;
        this.data_rev = data.data_rev;
    }
}

module.exports = ClienteCultura;