import React from 'react'

import './StylesExamples.css'

import styles from './StylesExamples.module.css'

function StylesExamples() {

    // inline (primeira forma)
    const inlineStyle = {
        color: "blue",
        fontSize: "3em"
    }

  return (

    <div>
        <h2 style={inlineStyle}>Estilos inline</h2>

        {/* arquivos de estilos (nao mt utilzado pq pode vazar css pra outras coisas) */}
        <p className='text'>Meu css</p>

        {/* CSS Modules (mais utilizada) */}
        <p className={styles.textPurple}>Meu CSS modules</p>

    </div>
  )
}

export default StylesExamples